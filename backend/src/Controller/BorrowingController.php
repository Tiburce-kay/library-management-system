<?php

namespace App\Controller;

use App\Entity\Borrowing;
use App\Entity\Book;
use App\Repository\BorrowingRepository;
use App\Repository\BookRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use App\Entity\User;

#[Route('/api/borrowings')]
class BorrowingController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(BorrowingRepository $borrowingRepository, #[CurrentUser] ?User $user): JsonResponse
    {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $borrowings = $borrowingRepository->findActiveByUser($user->getId());

        return $this->json(array_map(fn(Borrowing $b) => [
            'id' => $b->getId(),
            'bookId' => $b->getBook()->getId(),
            'bookTitle' => $b->getBook()->getTitle(),
            'borrowDate' => $b->getBorrowDate()->format('Y-m-d'),
            'dueDate' => $b->getDueDate()->format('Y-m-d'),
            'returnDate' => $b->getReturnDate()?->format('Y-m-d'),
            'status' => $b->getStatus(),
        ], $borrowings));
    }

    #[Route('', methods: ['POST'])]
    public function create(
        Request $request,
        EntityManagerInterface $em,
        BookRepository $bookRepository,
        #[CurrentUser] ?User $user
    ): JsonResponse {
        if (!$user) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $data = json_decode($request->getContent(), true);
        $book = $bookRepository->find($data['bookId'] ?? null);

        if (!$book) {
            return $this->json(['error' => 'Book not found'], 404);
        }

        if ($book->getAvailableCopies() <= 0) {
            return $this->json(['error' => 'No copies available'], 400);
        }

        $borrowing = new Borrowing();
        $borrowing->setUser($user);
        $borrowing->setBook($book);
        $borrowing->setDueDate(new \DateTimeImmutable('+14 days'));
        $borrowing->setStatus('active');

        $book->setAvailableCopies($book->getAvailableCopies() - 1);

        $em->persist($borrowing);
        $em->flush();

        return $this->json(['id' => $borrowing->getId()], 201);
    }

    #[Route('/{id}/return', methods: ['POST'])]
    public function returnBook(
        Borrowing $borrowing,
        EntityManagerInterface $em,
        #[CurrentUser] ?User $user
    ): JsonResponse {
        if (!$user || $borrowing->getUser()->getId() !== $user->getId()) {
            return $this->json(['error' => 'Unauthorized'], 401);
        }

        $borrowing->setReturnDate(new \DateTimeImmutable());
        $borrowing->setStatus('returned');
        $borrowing->getBook()->setAvailableCopies($borrowing->getBook()->getAvailableCopies() + 1);

        $em->flush();

        return $this->json(['success' => true]);
    }

    #[Route('/statistics', methods: ['GET'])]
    public function statistics(BorrowingRepository $borrowingRepository): JsonResponse
    {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');
        
        $stats = $borrowingRepository->getStatistics();

        return $this->json($stats);
    }
}

<?php

namespace App\Controller;

use App\Entity\Book;
use App\Repository\BookRepository;
use App\Repository\CategoryRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/books')]
class BookController extends AbstractController
{
    #[Route('', methods: ['GET'])]
    public function list(BookRepository $bookRepository, Request $request): JsonResponse
    {
        $search = $request->query->get('search', '');
        
        if ($search) {
            $books = $bookRepository->search($search);
        } else {
            $books = $bookRepository->findAll();
        }

        return $this->json(array_map(fn(Book $book) => [
            'id' => $book->getId(),
            'title' => $book->getTitle(),
            'author' => $book->getAuthor(),
            'isbn' => $book->getIsbn(),
            'description' => $book->getDescription(),
            'totalCopies' => $book->getTotalCopies(),
            'availableCopies' => $book->getAvailableCopies(),
            'publishedYear' => $book->getPublishedYear(),
            'publisher' => $book->getPublisher(),
            'category' => $book->getCategory() ? [
                'id' => $book->getCategory()->getId(),
                'name' => $book->getCategory()->getName(),
            ] : null,
        ], $books));
    }

    #[Route('/{id}', methods: ['GET'])]
    public function show(Book $book): JsonResponse
    {
        return $this->json([
            'id' => $book->getId(),
            'title' => $book->getTitle(),
            'author' => $book->getAuthor(),
            'isbn' => $book->getIsbn(),
            'description' => $book->getDescription(),
            'totalCopies' => $book->getTotalCopies(),
            'availableCopies' => $book->getAvailableCopies(),
            'publishedYear' => $book->getPublishedYear(),
            'publisher' => $book->getPublisher(),
            'category' => $book->getCategory() ? [
                'id' => $book->getCategory()->getId(),
                'name' => $book->getCategory()->getName(),
            ] : null,
        ]);
    }

    #[Route('', methods: ['POST'])]
    public function create(
        Request $request,
        EntityManagerInterface $em,
        CategoryRepository $categoryRepository
    ): JsonResponse {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');
        
        $data = json_decode($request->getContent(), true);

        $book = new Book();
        $book->setTitle($data['title'] ?? '');
        $book->setAuthor($data['author'] ?? '');
        $book->setIsbn($data['isbn'] ?? null);
        $book->setDescription($data['description'] ?? null);
        $book->setTotalCopies($data['totalCopies'] ?? 1);
        $book->setAvailableCopies($data['availableCopies'] ?? 1);
        $book->setPublishedYear($data['publishedYear'] ?? null);
        $book->setPublisher($data['publisher'] ?? null);

        if (isset($data['categoryId'])) {
            $category = $categoryRepository->find($data['categoryId']);
            $book->setCategory($category);
        }

        $em->persist($book);
        $em->flush();

        return $this->json(['id' => $book->getId()], 201);
    }

    #[Route('/{id}', methods: ['PUT'])]
    public function update(
        Book $book,
        Request $request,
        EntityManagerInterface $em,
        CategoryRepository $categoryRepository
    ): JsonResponse {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');
        
        $data = json_decode($request->getContent(), true);

        if (isset($data['title'])) $book->setTitle($data['title']);
        if (isset($data['author'])) $book->setAuthor($data['author']);
        if (isset($data['isbn'])) $book->setIsbn($data['isbn']);
        if (isset($data['description'])) $book->setDescription($data['description']);
        if (isset($data['totalCopies'])) $book->setTotalCopies($data['totalCopies']);
        if (isset($data['availableCopies'])) $book->setAvailableCopies($data['availableCopies']);
        if (isset($data['publishedYear'])) $book->setPublishedYear($data['publishedYear']);
        if (isset($data['publisher'])) $book->setPublisher($data['publisher']);
        if (isset($data['categoryId'])) {
            $category = $categoryRepository->find($data['categoryId']);
            $book->setCategory($category);
        }

        $em->flush();

        return $this->json(['success' => true]);
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(Book $book, EntityManagerInterface $em): JsonResponse
    {
        $this->denyAccessUnlessGranted('ROLE_ADMIN');
        
        $em->remove($book);
        $em->flush();

        return $this->json(['success' => true]);
    }
}

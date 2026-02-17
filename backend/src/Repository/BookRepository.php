<?php

namespace App\Repository;

use App\Entity\Book;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Book>
 */
class BookRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Book::class);
    }

    public function search(string $query): array
    {
        return $this->createQueryBuilder('b')
            ->where('b.title LIKE :query OR b.author LIKE :query OR b.isbn LIKE :query')
            ->setParameter('query', '%' . $query . '%')
            ->orderBy('b.title', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findAvailable(): array
    {
        return $this->createQueryBuilder('b')
            ->where('b.availableCopies > 0')
            ->orderBy('b.title', 'ASC')
            ->getQuery()
            ->getResult();
    }
}

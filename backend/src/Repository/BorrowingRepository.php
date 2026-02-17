<?php

namespace App\Repository;

use App\Entity\Borrowing;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Borrowing>
 */
class BorrowingRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Borrowing::class);
    }

    public function findActiveByUser(int $userId): array
    {
        return $this->createQueryBuilder('b')
            ->where('b.user = :userId')
            ->andWhere('b.status = :status')
            ->setParameter('userId', $userId)
            ->setParameter('status', 'active')
            ->orderBy('b.dueDate', 'ASC')
            ->getQuery()
            ->getResult();
    }

    public function findOverdue(): array
    {
        return $this->createQueryBuilder('b')
            ->where('b.status = :status')
            ->andWhere('b.dueDate < :now')
            ->setParameter('status', 'active')
            ->setParameter('now', new \DateTimeImmutable())
            ->getQuery()
            ->getResult();
    }

    public function getStatistics(): array
    {
        $qb = $this->createQueryBuilder('b');
        
        return [
            'total_borrowings' => (int)$qb->select('COUNT(b.id)')->getQuery()->getSingleScalarResult(),
            'active_borrowings' => (int)$this->createQueryBuilder('b')
                ->select('COUNT(b.id)')
                ->where('b.status = :status')
                ->setParameter('status', 'active')
                ->getQuery()
                ->getSingleScalarResult(),
            'returned_borrowings' => (int)$this->createQueryBuilder('b')
                ->select('COUNT(b.id)')
                ->where('b.status = :status')
                ->setParameter('status', 'returned')
                ->getQuery()
                ->getSingleScalarResult(),
        ];
    }
}

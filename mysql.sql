-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 19, 2024 at 11:05 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `user`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `mobile` varchar(20) DEFAULT NULL,
  `password` varchar(50) DEFAULT NULL,
  `status` varchar(10) DEFAULT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `mobile`, `password`, `status`, `createdAt`, `updatedAt`) VALUES
(4, 'Jacky', 'Node4@gmail.com', '45785445585', '$2b$10$I9xS/ahXYr17nQQxjchfKuc0gF.9A5u2fKKed5/3bsG', 'active', '2024-01-17 05:29:19', '2024-01-17 08:05:37'),
(5, 'Node', 'Node@gmail.com', '45785445585', '$2b$10$tq6v0PGHg9eR1wtNl3vfAOxLUtXh2EKcFEjaGysUA3d', 'active', '2024-01-17 06:52:34', '2024-01-17 06:52:34'),
(6, 'Node', 'Node1@gmail.com', '45785445585', '$2b$10$PZVHnLVoLG54EaZ0djgVyeRD6hkyGpTsGIfod.E8rs5', 'active', '2024-01-17 07:08:22', '2024-01-17 07:08:22'),
(7, 'Node', 'Node2@gmail.com', '45785445585', '$2b$10$dOK9Pqaa8YbrzjJLn6EjVOS9v0kJAT4j00xrPvvquge', 'active', '2024-01-17 07:13:58', '2024-01-17 07:13:58'),
(12, 'Node', 'Node2@gmail.com', '45785445585', '$2b$10$QWuCb1e6y7YAZPbl520Qn.9pHiUXjNVKx5BDoxQ8WJd', 'active', '2024-01-17 07:32:57', '2024-01-17 07:32:57'),
(13, 'Node', 'Node2@gmail.com', '45785445585', '$2b$10$O6KiciAFrkvW1xRDNuAY9.jgh634EfZZiQGJh0z6/77', 'active', '2024-01-17 07:37:20', '2024-01-17 07:37:20'),
(14, 'Node', 'Node2@gmail.com', '45785445585', '$2b$10$GRjyflXCmkbojSa/z9qXsO5QpEDKrAbb1ZFbSLA1s/j', 'active', '2024-01-17 07:39:33', '2024-01-17 07:39:33'),
(15, 'Node', 'Node3@gmail.com', '45785445585', '$2b$10$QfTuLYvJHsXtfGCGImU0de.19R/tMPRIxzW7PkirhRl', 'active', '2024-01-17 07:41:11', '2024-01-17 07:41:11'),
(16, 'Node', 'Node3@gmail.com', '45785445585', '$2b$10$CQugK1GgkkwxNm3M12lBkuEBg3hUmF7gScJMiSH4mSE', 'active', '2024-01-17 07:41:20', '2024-01-17 07:41:20'),
(17, 'Node', 'Node5@gmail.com', '45785445585', '$2b$10$Hfs4H84aY/V.UEDM.FD37.Rc3gD0Ti95YDW/.Mh3ody', 'pending', '2024-01-17 07:48:59', '2024-01-18 13:05:58');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

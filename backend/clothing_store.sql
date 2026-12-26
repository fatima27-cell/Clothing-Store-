-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 22, 2026 at 03:34 PM
-- Server version: 10.11.20-MariaDB
-- PHP Version: 8.3.38

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `clothing_store`
--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `category` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `stock` int(11) DEFAULT 10
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `price`, `category`, `description`, `image_url`, `stock`) VALUES
(1, 'Men\'s T-Shirt', 2000.00, 'Men', 'Casual men\'s T-shirt', '/images/t-shirt.jpg', 10),
(2, 'Women\'s Dress', 8800.00, 'Women', 'Elegant women\'s dress', '/images/Womendress1.jpg', 10),
(3, 'Men\'s Trouser', 1500.00, 'Men', 'Comfortable men\'s trouser', '/images/Mentrouser.jpg', 10),
(4, 'Women\'s Dress', 10000.00, 'Women', 'Stylish women\'s dress', '/images/Womendress2.jpg', 10),
(5, 'Men\'s Jacket', 9000.00, 'Men', 'Fashionable men\'s jacket', '/images/Menjacket.jpg', 10),
(6, 'Women\'s Tracksuit', 6500.00, 'Women', 'Comfortable women\'s tracksuit', '/images/Womentracksuit.jpg', 10),
(7, 'Men\'s Blazer', 7500.00, 'Men', 'Formal men\'s blazer', '/images/Menblazer.jpg', 10),
(8, 'Women\'s Jacket', 3000.00, 'Women', 'Stylish women\'s jacket', '/images/WomenJacket.jpg', 10),
(9, 'Men\'s Tracksuit', 3000.00, 'Men', 'Casual men\'s tracksuit', '/images/Mentracksuit.jpg', 10),
(10, 'Women\'s Blazer', 5400.00, 'Women', 'Elegant women\'s blazer', '/images/Womenblazer.jpg', 10);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

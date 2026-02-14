-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 14, 2026 at 09:41 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `student_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `classes`
--

CREATE TABLE `classes` (
  `class_id` int(11) NOT NULL,
  `class_name` varchar(50) NOT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `classes`
--

INSERT INTO `classes` (`class_id`, `class_name`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Nursery', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(2, 'LKG', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(3, 'UKG', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(4, '1st', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(5, '2nd', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(6, '3rd', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(7, '4th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(8, '5th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(9, '6th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(10, '7th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(11, '8th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(12, '9th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(13, '10th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(14, '11th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04'),
(15, '12th', 'Active', '2026-02-14 06:50:04', '2026-02-14 06:50:04');

-- --------------------------------------------------------

--
-- Table structure for table `sections`
--

CREATE TABLE `sections` (
  `sec_id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `section_name` varchar(50) NOT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sections`
--

INSERT INTO `sections` (`sec_id`, `class_id`, `section_name`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(2, 1, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(3, 1, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(4, 2, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(5, 2, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(6, 2, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(7, 3, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(8, 3, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(9, 3, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(10, 4, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(11, 4, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(12, 4, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(13, 5, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(14, 5, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(15, 5, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(16, 6, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(17, 6, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(18, 6, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(19, 7, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(20, 7, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(21, 7, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(22, 8, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(23, 8, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(24, 8, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(25, 9, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(26, 9, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(27, 9, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(28, 10, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(29, 10, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(30, 10, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(31, 11, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(32, 11, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(33, 11, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(34, 12, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(35, 12, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(36, 12, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(37, 13, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(38, 13, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(39, 13, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(40, 14, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(41, 14, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(42, 14, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(43, 15, 'A', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(44, 15, 'B', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22'),
(45, 15, 'C', 'Active', '2026-02-14 06:50:22', '2026-02-14 06:50:22');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `adm_id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `class_id` int(11) DEFAULT NULL,
  `section_id` int(11) DEFAULT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_deleted` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`adm_id`, `name`, `class_id`, `section_id`, `phone`, `status`, `created_at`, `updated_at`, `is_deleted`) VALUES
(4, 'Cruz Moreno', 1, 1, '+1 (363) 732-29', 'Active', '2026-02-14 06:31:18', '2026-02-14 06:47:36', 1),
(5, 'Carolyn West', 1, 1, '9876598765', 'Active', '2026-02-14 06:47:45', '2026-02-14 07:00:56', 0),
(6, 'Cameran Good', 14, 14, '9876543210', 'Active', '2026-02-14 06:55:03', '2026-02-14 07:00:59', 1),
(7, 'BHAWNA SONI', 8, 23, '9876543210', 'Active', '2026-02-14 06:59:14', '2026-02-14 07:01:56', 1),
(8, 'Emerson Burch', 5, 15, '9876543210', 'Active', '2026-02-14 07:02:06', '2026-02-14 07:02:06', 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `classes`
--
ALTER TABLE `classes`
  ADD PRIMARY KEY (`class_id`);

--
-- Indexes for table `sections`
--
ALTER TABLE `sections`
  ADD PRIMARY KEY (`sec_id`),
  ADD KEY `class_id` (`class_id`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`adm_id`),
  ADD KEY `fk_student_class` (`class_id`),
  ADD KEY `fk_student_section` (`section_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `classes`
--
ALTER TABLE `classes`
  MODIFY `class_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `sections`
--
ALTER TABLE `sections`
  MODIFY `sec_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `adm_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `sections`
--
ALTER TABLE `sections`
  ADD CONSTRAINT `sections_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`class_id`) ON DELETE CASCADE;

--
-- Constraints for table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `fk_student_class` FOREIGN KEY (`class_id`) REFERENCES `classes` (`class_id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_student_section` FOREIGN KEY (`section_id`) REFERENCES `sections` (`sec_id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

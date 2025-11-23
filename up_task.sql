-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 23-11-2025 a las 19:14:45
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `up_task`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proyectos`
--

CREATE TABLE `proyectos` (
  `id` int(11) NOT NULL,
  `proyecto` varchar(60) NOT NULL,
  `url` varchar(32) NOT NULL,
  `propietarioId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `proyectos`
--

INSERT INTO `proyectos` (`id`, `proyecto`, `url`, `propietarioId`) VALUES
(1, 'neva tema', '4edfd601a6092ae742f325ff4d8a5b19', 1),
(2, 'neva tema', 'e92445b55965f4a9e8d4c0234dd6735a', 1),
(3, 'neva tema', 'bb70f84e84572cc2853a4bb450fe842d', 1),
(4, 'neva tema', 'eb4f3746623bdf63db9635f35bef6999', 1),
(5, 'sd', 'e49a9d9209f5ffc1aa3d7f77552f36b8', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tareas`
--

CREATE TABLE `tareas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(60) NOT NULL,
  `estado` tinyint(1) NOT NULL DEFAULT 0,
  `proyectoId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `tareas`
--

INSERT INTO `tareas` (`id`, `nombre`, `estado`, `proyectoId`) VALUES
(18, 'week', 1, 1),
(19, 'day', 0, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) DEFAULT NULL,
  `email` varchar(50) DEFAULT NULL,
  `password` varchar(60) DEFAULT NULL,
  `token` varchar(30) DEFAULT NULL,
  `confirmado` tinyint(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `token`, `confirmado`) VALUES
(1, ' MARIAMi', 'admin2@gmail.com', '$2y$10$iuY9MWqrzf2tsG8ngVzt5eFc4aK0q7BIakIEkl9gQYrG6.SR6sDRK', '691ba7b939d10', 1),
(2, ' MARIAM', 'beruashvilimariam10@gmail.com', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '691ba82e19b02', 1),
(3, ' MARIAM', 'mari.bero@mail.ru', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '6921ea72cdd9c', 1),
(4, 'MARIAM', 'mariami@mail.ru', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '6921fe5c9eb1b', 1),
(5, 'MARIAM', 'mariami@gmail.com', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '69223d5c30004', 1),
(6, 'Tinte', 'mariami1@gmail.com', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '692242881ade9', 1),
(7, 'MARIAM', 'mariami12@gmail.com', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '692308ac19dc4', 1),
(8, 'MARIAM', 'maria1mi@gmail.com', '$2y$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36T6iA6E8NqjO', '', 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `proyectos`
--
ALTER TABLE `proyectos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `url` (`url`),
  ADD KEY `proyectos_ibfk_1` (`propietarioId`);

--
-- Indices de la tabla `tareas`
--
ALTER TABLE `tareas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tareas_ibfk_1` (`proyectoId`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `proyectos`
--
ALTER TABLE `proyectos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `tareas`
--
ALTER TABLE `tareas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `proyectos`
--
ALTER TABLE `proyectos`
  ADD CONSTRAINT `proyectos_ibfk_1` FOREIGN KEY (`propietarioId`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `tareas`
--
ALTER TABLE `tareas`
  ADD CONSTRAINT `tareas_ibfk_1` FOREIGN KEY (`proyectoId`) REFERENCES `proyectos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

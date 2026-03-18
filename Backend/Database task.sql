CREATE DATABASE todo;
use todo;
create table tasks (
id int auto_increment primary key,
title varchar(255),
description TEXT,
status ENUM('pendiente','completado')
);
create database hotel_reservation_system;
use hotel_reservation_system;
CREATE TABLE hotel(hotel_id INT PRIMARY KEY AUTO_INCREMENT,hotel_name VARCHAR(100),location VARCHAR(100),
phone_no VARCHAR(15),email VARCHAR(100));
CREATE TABLE guest(guest_id INT PRIMARY KEY AUTO_INCREMENT,guest_name VARCHAR(100),phone_no VARCHAR(15),email VARCHAR(100),address VARCHAR(255));
CREATE TABLE room (room_id INT PRIMARY KEY AUTO_INCREMENT,room_no INT NOT NULL,room_type VARCHAR(50),price DECIMAL(10,2),
    status VARCHAR(20),hotel_id INT,FOREIGN KEY (hotel_id)REFERENCES hotel(hotel_id)ON DELETE CASCADE);
CREATE TABLE staff (staff_id INT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(100) NOT NULL,role VARCHAR(50),phone_no VARCHAR(15),
salary DECIMAL(10,2),hotel_id INT,FOREIGN KEY (hotel_id)REFERENCES hotel(hotel_id)ON DELETE CASCADE);
CREATE TABLE reservation(reservation_id INT PRIMARY KEY AUTO_INCREMENT,guest_id INT,room_id INT,
booking_date DATE,check_in_date DATE,check_out_date DATE,FOREIGN KEY (guest_id)REFERENCES guest(guest_id)ON DELETE CASCADE,
FOREIGN KEY (room_id)REFERENCES room(room_id)ON DELETE CASCADE);
CREATE TABLE payment (payment_id INT PRIMARY KEY AUTO_INCREMENT,reservation_id INT,payment_mode VARCHAR(50),
payment_date DATE,amount DECIMAL(10,2),FOREIGN KEY (reservation_id)REFERENCES reservation(reservation_id) ON DELETE CASCADE);
SHOW TABLES;
INSERT INTO hotel(hotel_name, location, phone_no, email)VALUES
('Ocean View', 'Udupi', '9876543210', 'ocean@gmail.com');
INSERT INTO guest(guest_name,phone_no,email,address)VALUES
('Abhijna','9876543211','abhi@gmail.com','Udupi');
INSERT INTO ROOM(room_no,room_type,price,status,hotel_id)VALUES
(101,'Deluxe',2500,'Available',1);
INSERT INTO STAFF(name,role,phone_no,salary,hotel_id)VALUES
('Ramesh','Manager','9876500000',30000,1);
INSERT INTO reservation (guest_id, room_id, booking_date, check_in_date, check_out_date) VALUES
 (1, 1, '2026-05-27', '2026-05-28', '2026-05-30');
 INSERT INTO payment (reservation_id, payment_mode, payment_date, amount) VALUES
 (1, 'UPI', '2026-05-27', 5000);
 SELECT * FROM hotel;
 SELECT * FROM guest;
 SELECT * FROM room;
 SELECT * FROM staff;
 SELECT * FROM reservation;
 SELECT * FROM payment;
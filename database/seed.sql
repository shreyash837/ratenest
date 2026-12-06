-- Demo data for testing (run schema.sql first)
-- Password for all demo users: Demo@1234

-- Users
INSERT INTO users (user_id, name, email, password_hash, address, role) VALUES
('00000000-0000-0000-0000-000000000001', 'Rahul Suresh Sharma Patil', 'rahul@example.com', crypt('Demo@1234', gen_salt('bf', 10)), 'Kothrud, Pune', 'STORE_OWNER'),
('00000000-0000-0000-0000-000000000002', 'Priya Anil Deshmukh Joshi', 'priya@example.com', crypt('Demo@1234', gen_salt('bf', 10)), 'Andheri, Mumbai', 'STORE_OWNER'),
('00000000-0000-0000-0000-000000000003', 'Amit Vijay Kulkarni Pawar', 'amit@example.com', crypt('Demo@1234', gen_salt('bf', 10)), 'College Road, Nashik', 'STORE_OWNER'),
('00000000-0000-0000-0000-000000000004', 'Sneha Rajesh Jadhav More', 'sneha@example.com', crypt('Demo@1234', gen_salt('bf', 10)), 'Wakad, Pune', 'USER'),
('00000000-0000-0000-0000-000000000005', 'Vikas Mahesh Shinde Gaikwad', 'vikas@example.com', crypt('Demo@1234', gen_salt('bf', 10)), 'Thane West, Thane', 'USER'),
('00000000-0000-0000-0000-000000000006', 'Neha Prakash Chavan Bhosale', 'neha@example.com', crypt('Demo@1234', gen_salt('bf', 10)), 'Hadapsar, Pune', 'USER');

-- Stores (one for each owner)
INSERT INTO stores (store_id, name, email, address, owner_id) VALUES
('00000000-0000-0000-0000-0000000000a1', 'Sharma General Super Store', 'sharma.store@example.com', 'FC Road, Pune', '00000000-0000-0000-0000-000000000001'),
('00000000-0000-0000-0000-0000000000a2', 'Deshmukh Electronics Showroom', 'deshmukh.store@example.com', 'Link Road, Mumbai', '00000000-0000-0000-0000-000000000002'),
('00000000-0000-0000-0000-0000000000a3', 'Kulkarni Fresh Grocery Market', 'kulkarni.store@example.com', 'Gangapur Road, Nashik', '00000000-0000-0000-0000-000000000003');

-- Ratings (user_id, store_id, rating)
INSERT INTO ratings (user_id, store_id, rating) VALUES
('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a1', 5),
('00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-0000000000a1', 4),
('00000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-0000000000a1', 3),
('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-0000000000a2', 2),
('00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-0000000000a2', 5);
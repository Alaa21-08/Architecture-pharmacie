-- ============================================
-- Online Pharmacy - Sample Data
-- ============================================

-- Sample Products
-- ============================================
USE pharmacy_products;

INSERT INTO products (name, description, category, price, stock_quantity, image_url, prescription_required, manufacturer, expiry_date) VALUES
-- Médicaments sur ordonnance
('Amoxicilline 500mg', 'Antibiotique à large spectre pour infections bactériennes', 'Antibiotiques', 12.50, 150, '/images/amoxicilline.jpg', TRUE, 'Sanofi', '2026-06-30'),
('Doliprane 1000mg', 'Paracétamol pour douleurs et fièvre', 'Antalgiques', 3.80, 500, '/images/doliprane.jpg', FALSE, 'Sanofi', '2026-12-31'),
('Ibuprofène 400mg', 'Anti-inflammatoire non stéroïdien', 'Anti-inflammatoires', 4.20, 300, '/images/ibuprofene.jpg', FALSE, 'Advil', '2026-08-15'),
('Oméprazole 20mg', 'Inhibiteur de la pompe à protons pour reflux gastrique', 'Gastro-entérologie', 8.90, 200, '/images/omeprazole.jpg', TRUE, 'AstraZeneca', '2026-03-20'),
('Ventoline 100mcg', 'Bronchodilatateur pour asthme', 'Respiratoire', 6.50, 100, '/images/ventoline.jpg', TRUE, 'GSK', '2025-11-30'),

-- Vitamines et Suppléments
('Vitamine D3 1000 UI', 'Supplément de vitamine D pour os et immunité', 'Vitamines', 9.90, 400, '/images/vitamine-d.jpg', FALSE, 'Arkopharma', '2027-01-15'),
('Magnésium B6', 'Complément magnésium et vitamine B6 anti-fatigue', 'Vitamines', 11.50, 250, '/images/magnesium.jpg', FALSE, 'Bion', '2026-09-10'),
('Oméga 3', 'Acides gras essentiels pour santé cardiovasculaire', 'Compléments', 15.90, 180, '/images/omega3.jpg', FALSE, 'Solgar', '2026-07-25'),
('Probiotiques', 'Ferments lactiques pour flore intestinale', 'Compléments', 18.50, 120, '/images/probiotiques.jpg', FALSE, 'Lactibiane', '2026-05-18'),
('Multivitamines', 'Complexe multivitaminé quotidien', 'Vitamines', 13.20, 300, '/images/multivitamines.jpg', FALSE, 'Centrum', '2026-10-30'),

-- Soins et Hygiène
('Sérum Physiologique', 'Solution saline pour nettoyage nasal et oculaire', 'Hygiène', 4.50, 600, '/images/serum.jpg', FALSE, 'Gilbert', '2027-02-28'),
('Compresses Stériles', 'Compresses de gaze stériles 10x10cm', 'Matériel médical', 3.20, 450, '/images/compresses.jpg', FALSE, 'Urgo', '2028-01-15'),
('Thermomètre Digital', 'Thermomètre électronique précis', 'Matériel médical', 8.90, 80, '/images/thermometre.jpg', FALSE, 'Braun', NULL),
('Masques Chirurgicaux', 'Boîte de 50 masques type II', 'Protection', 12.90, 200, '/images/masques.jpg', FALSE, 'Medicom', '2026-12-31'),
('Gel Hydroalcoolique', 'Solution désinfectante mains 500ml', 'Hygiène', 5.50, 350, '/images/gel.jpg', FALSE, 'Anios', '2026-11-20'),

-- Dermatologie
('Crème Hydratante', 'Crème visage peaux sensibles', 'Dermatologie', 14.90, 150, '/images/creme.jpg', FALSE, 'La Roche-Posay', '2026-08-30'),
('Écran Solaire SPF50', 'Protection solaire très haute', 'Dermatologie', 16.50, 180, '/images/solaire.jpg', FALSE, 'Avène', '2026-06-15'),
('Cicatrisant', 'Pommade cicatrisante plaies superficielles', 'Dermatologie', 7.80, 220, '/images/cicatrisant.jpg', FALSE, 'Cicalfate', '2026-09-25'),

-- Premiers Secours
('Pansements Assortis', 'Boîte de pansements diverses tailles', 'Premiers secours', 5.90, 400, '/images/pansements.jpg', FALSE, 'Hansaplast', '2027-03-10'),
('Bande Élastique', 'Bande de contention 3m', 'Premiers secours', 4.20, 180, '/images/bande.jpg', FALSE, 'Thuasne', '2027-12-31'),

-- Bébé et Enfant
('Doliprane Enfant', 'Paracétamol sirop 2.4% 100ml', 'Pédiatrie', 3.50, 200, '/images/doliprane-enfant.jpg', FALSE, 'Sanofi', '2026-07-20'),
('Sérum Physiologique Bébé', 'Dosettes unidoses stériles x30', 'Pédiatrie', 3.90, 300, '/images/serum-bebe.jpg', FALSE, 'Physiodose', '2027-01-30'),
('Crème Change Bébé', 'Crème protectrice siège 100ml', 'Pédiatrie', 6.80, 160, '/images/creme-bebe.jpg', FALSE, 'Mustela', '2026-10-15');

-- Sample Orders
-- ============================================
USE pharmacy_orders;

INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, total_amount, status, payment_method, payment_status) VALUES
('Marie Dubois', 'marie.dubois@email.fr', '0612345678', '15 Rue de la Paix, 75002 Paris', 45.80, 'CONFIRMED', 'CARTE_BANCAIRE', 'PAID'),
('Jean Martin', 'jean.martin@email.fr', '0623456789', '28 Avenue des Champs, 69001 Lyon', 32.50, 'SHIPPED', 'PAYPAL', 'PAID'),
('Sophie Bernard', 'sophie.bernard@email.fr', '0634567890', '42 Boulevard Victor Hugo, 33000 Bordeaux', 78.90, 'DELIVERED', 'CARTE_BANCAIRE', 'PAID'),
('Pierre Petit', 'pierre.petit@email.fr', '0645678901', '7 Place de la République, 13001 Marseille', 24.60, 'PENDING', 'VIREMENT', 'PENDING'),
('Claire Rousseau', 'claire.rousseau@email.fr', '0656789012', '33 Rue du Commerce, 31000 Toulouse', 56.30, 'CONFIRMED', 'CARTE_BANCAIRE', 'PAID');

INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, subtotal) VALUES
-- Order 1: Marie Dubois
(1, 2, 'Doliprane 1000mg', 2, 3.80, 7.60),
(1, 6, 'Vitamine D3 1000 UI', 1, 9.90, 9.90),
(1, 7, 'Magnésium B6', 2, 11.50, 23.00),
(1, 11, 'Sérum Physiologique', 1, 4.50, 4.50),

-- Order 2: Jean Martin
(2, 3, 'Ibuprofène 400mg', 1, 4.20, 4.20),
(2, 15, 'Gel Hydroalcoolique', 2, 5.50, 11.00),
(2, 19, 'Pansements Assortis', 3, 5.90, 17.70),

-- Order 3: Sophie Bernard
(3, 8, 'Oméga 3', 2, 15.90, 31.80),
(3, 9, 'Probiotiques', 1, 18.50, 18.50),
(3, 16, 'Crème Hydratante', 1, 14.90, 14.90),
(3, 17, 'Écran Solaire SPF50', 1, 16.50, 16.50),

-- Order 4: Pierre Petit
(4, 2, 'Doliprane 1000mg', 3, 3.80, 11.40),
(4, 12, 'Compresses Stériles', 2, 3.20, 6.40),
(4, 18, 'Cicatrisant', 1, 7.80, 7.80),

-- Order 5: Claire Rousseau
(5, 10, 'Multivitamines', 2, 13.20, 26.40),
(5, 13, 'Thermomètre Digital', 1, 8.90, 8.90),
(5, 14, 'Masques Chirurgicaux', 1, 12.90, 12.90),
(5, 20, 'Bande Élastique', 2, 4.20, 8.40);

-- Sample Deliveries
-- ============================================
USE pharmacy_deliveries;

INSERT INTO deliveries (order_id, tracking_number, delivery_address, city, postal_code, latitude, longitude, status, estimated_delivery_date, courier_name, courier_phone) VALUES
(1, 'PH2024120001', '15 Rue de la Paix, 75002 Paris', 'Paris', '75002', 48.8698, 2.3318, 'IN_TRANSIT', '2024-12-16', 'Colissimo', '0800123456'),
(2, 'PH2024120002', '28 Avenue des Champs, 69001 Lyon', 'Lyon', '69001', 45.7640, 4.8357, 'IN_TRANSIT', '2024-12-17', 'Chronopost', '0800234567'),
(3, 'PH2024120003', '42 Boulevard Victor Hugo, 33000 Bordeaux', 'Bordeaux', '33000', 44.8378, -0.5792, 'DELIVERED', '2024-12-13', 'DPD', '0800345678'),
(5, 'PH2024120005', '33 Rue du Commerce, 31000 Toulouse', 'Toulouse', '31000', 43.6047, 1.4442, 'PREPARING', '2024-12-18', 'Colissimo', '0800123456');

-- Update delivery 3 with actual delivery date
UPDATE deliveries SET actual_delivery_date = '2024-12-13 14:30:00' WHERE id = 3;

INSERT INTO delivery_status_history (delivery_id, status, location, notes) VALUES
-- Delivery 1 history
(1, 'PREPARING', 'Entrepôt Paris', 'Commande en préparation'),
(1, 'SHIPPED', 'Centre de tri Paris', 'Colis expédié'),
(1, 'IN_TRANSIT', 'En route vers Paris 75002', 'Livraison prévue demain'),

-- Delivery 2 history
(2, 'PREPARING', 'Entrepôt Lyon', 'Commande en préparation'),
(2, 'SHIPPED', 'Centre de tri Lyon', 'Colis expédié'),
(2, 'IN_TRANSIT', 'En route vers Lyon 69001', 'Livraison prévue dans 2 jours'),

-- Delivery 3 history
(3, 'PREPARING', 'Entrepôt Bordeaux', 'Commande en préparation'),
(3, 'SHIPPED', 'Centre de tri Bordeaux', 'Colis expédié'),
(3, 'IN_TRANSIT', 'En route vers Bordeaux 33000', 'En cours de livraison'),
(3, 'DELIVERED', 'Bordeaux 33000', 'Colis livré et signé'),

-- Delivery 5 history (which has ID 4 due to sequence skipping of order 4)
(4, 'PREPARING', 'Entrepôt Toulouse', 'Commande en préparation');

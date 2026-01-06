-- setup.sql
-- Initializes database tables and test data for Sweet Shop

-- PRODUCTS TABLE
-- Stores details of each sweet sold in the shop
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,  -- Unique product id
    name VARCHAR(100) NOT NULL,         -- Product display name
    price DECIMAL(5,2) NOT NULL,        -- Retail price in euros
    image VARCHAR(255)                  -- Image filename for display
);

-- PRODUCTS INSERTED

INSERT INTO products (name, price, image) VALUES
("Tubble Gum", 1.20, "Tubble Gum.jpg"),
("Baby Ruth", 1.25, "BabyRuth.jpg"),
("Barratt Fruit Salad Stick Packs", 0.90, "Barratt Fruit Salad Stick Packs.jpg"),
("Bounty Crispy", 1.30, "BountyCrispy.jpg"),
("Chupa Chups Melody Pop", 1.10, "ChupaChupsMelodyPop.jpg"),
("Dip Dab", 0.80, "dipdab.jpg"),
("Drumstick Chew Bar 18g", 0.75, "Drumstick Chew Bar 18g.jpg"),
("Galaxy Mini Eggs", 1.50, "GalayMiniEggs.jpg"),
("Jolly Rancher Gummies", 1.80, "JollyRancherGummies.jpg"),
("Jolly Rancher Gummies Sours", 1.80, "JollyRancherGummiesSours.jpg"),
("Jolly Rancher Hard 198g", 2.50, "JollyRancherHard198g.jpg"),
("Jolly Rancher Hard 397g", 3.90, "JollyRancherHard397g.jpg"),
("Lay's KFC Original Recipe 150g", 2.20, "Lay's KFC Original Recipe 150g.jpg"),
("Lay's Subway Teriyaki 150g", 2.20, "Lay's Subway Teriyaki 150g.jpg"),
("M&M's Crispy Choco Eggs Bag", 2.00, "M&M's Crispy Choco Eggs Bag.jpg"),
("M&M's Peanut Butter (80g)", 1.70, "M&M's Peanut Butter (80g).jpg"),
("M&M's Peanut Butter (144g)", 2.40, "M&M's Peanut Butter (144g).jpg"),
("Mini Eggs 74g", 1.60, "MiniEggs74g.jpg"),
("Mini Eggs Bar", 1.60, "MiniEggsBar.jpg"),
("Pringles Ranch (158g)", 2.30, "Pringles Ranch (158g).jpg"),
("Swizzels Double Dip 19g", 0.70, "Swizzels Double Dip 19g.jpg"),
("Swizzels Love Heart Roll 39g", 0.85, "Swizzels Love Heart Roll 39g.jpg"),
("Swizzels Refreshers Cherry Cola Flavour Chew Bar 18g", 0.80, "Swizzels Refreshers Cherry Cola Flavour Chew Bar 18g.jpg"),
("Swizzels Refreshers Original Bar 18g", 0.80, "Swizzels Refreshers Original Bar 18g.jpg");

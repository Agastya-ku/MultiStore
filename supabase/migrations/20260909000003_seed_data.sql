-- ==============================================================================
-- MULTISTORE DATABASE MIGRATION: 000003_seed_data.sql
-- Phase 1: Database Foundation
-- Seeds: 16 Retail Categories, 130+ Realistic Indian Departmental Products,
-- and Multi-Shop Merchant Demo Data
-- ==============================================================================

-- ==============================================================================
-- 1. Seed Categories (16 Realistic Indian Kirana & Departmental Categories)
-- ==============================================================================

INSERT INTO public.categories (id, name, description, image_url, is_active)
VALUES
    ('c1000000-0000-0000-0000-000000000001', 'Dairy', 'Fresh milk, butter, cheese, curd, paneer, and milk products', '/categories/dairy.png', true),
    ('c1000000-0000-0000-0000-000000000002', 'Grocery', 'Salt, sugar, jaggery, cooking essentials, sauces, and seasonings', '/categories/grocery.png', true),
    ('c1000000-0000-0000-0000-000000000003', 'Staples', 'Atta, rice, basmati, maida, sooji, besan, and whole grains', '/categories/staples.png', true),
    ('c1000000-0000-0000-0000-000000000004', 'Pulses', 'Toor dal, moong dal, chana dal, rajma, and chickpeas', '/categories/pulses.png', true),
    ('c1000000-0000-0000-0000-000000000005', 'Spices', 'Whole & blended spices, turmeric, chilli, garam masala, cumin', '/categories/spices.png', true),
    ('c1000000-0000-0000-0000-000000000006', 'Oil', 'Refined sunflower oil, mustard oil, groundnut oil, and pure desi ghee', '/categories/oil.png', true),
    ('c1000000-0000-0000-0000-000000000007', 'Beverages', 'Tea leaves, instant coffee, health food drinks, and juices', '/categories/beverages.png', true),
    ('c1000000-0000-0000-0000-000000000008', 'Snacks', 'Namkeen, bhujia, potato chips, extruded snacks, and sweets', '/categories/snacks.png', true),
    ('c1000000-0000-0000-0000-000000000009', 'Biscuits', 'Glucose biscuits, butter cookies, cream biscuits, and rusks', '/categories/biscuits.png', true),
    ('c1000000-0000-0000-0000-000000000010', 'Breakfast', 'Cereals, oats, instant idli/dosa mixes, honey, and jams', '/categories/breakfast.png', true),
    ('c1000000-0000-0000-0000-000000000011', 'Personal Care', 'Bathing soaps, toothpastes, shampoos, hair oils, creams', '/categories/personal_care.png', true),
    ('c1000000-0000-0000-0000-000000000012', 'Home Care', 'Air fresheners, mosquito repellents, sprays, and incense sticks', '/categories/home_care.png', true),
    ('c1000000-0000-0000-0000-000000000013', 'Cleaning', 'Detergent powders, dishwash liquids, toilet & surface cleaners', '/categories/cleaning.png', true),
    ('c1000000-0000-0000-0000-000000000014', 'Baby Care', 'Diapers, gentle baby shampoo, wipes, baby food, and powder', '/categories/baby_care.png', true),
    ('c1000000-0000-0000-0000-000000000015', 'Bakery', 'Fresh bread, pav, burger buns, dry fruit cakes, and rusks', '/categories/bakery.png', true),
    ('c1000000-0000-0000-0000-000000000016', 'Household', 'Batteries, kitchen tissues, aluminum foil, and cleaning cloths', '/categories/household.png', true)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    is_active = EXCLUDED.is_active;

-- ==============================================================================
-- 2. Seed Master Catalog Products (~135 Realistic Indian Departmental Products)
-- ==============================================================================

INSERT INTO public.catalog_products 
    (id, category_id, name, brand, description, unit, pack_size, barcode, suggested_price, is_active)
VALUES
    -- --- CATEGORY 1: Dairy ---
    ('d1000000-0001-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000001', 'Amul Taaza Homogenised Toned Milk', 'Amul', 'Long life UHT treated toned milk, min 3.0% fat', '1 Litre', '1L Tetra Pak', '8901262010014', 74.00, true),
    ('d1000000-0001-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000001', 'Amul Gold Full Cream Fresh Milk', 'Amul', 'Rich pasteurised fresh milk, min 6.0% fat', '1 Litre', '1L Pouch', '8901262010021', 68.00, true),
    ('d1000000-0001-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000001', 'Mother Dairy Full Cream Milk', 'Mother Dairy', 'Standardized creamy milk for chai, sweets, and coffee', '500 ml', '500ml Pouch', '8901648001014', 34.00, true),
    ('d1000000-0001-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000001', 'Amul Pasteurised Salted Butter', 'Amul', 'The Taste of India classic delicious salted butter block', '500 g', '500g Carton', '8901262020020', 285.00, true),
    ('d1000000-0001-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000001', 'Amul Pasteurised Salted Butter', 'Amul', 'Everyday table butter block', '100 g', '100g Carton', '8901262020013', 60.00, true),
    ('d1000000-0001-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000001', 'Amul Fresh Malai Paneer', 'Amul', 'Soft, rich cottage cheese cubes block for curries', '200 g', '200g Vacuum Pack', '8901262030012', 95.00, true),
    ('d1000000-0001-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000001', 'Amul Masti Dahi', 'Amul', 'Thick pasteurised probiotic curd cup', '400 g', '400g Pouch', '8901262040011', 35.00, true),
    ('d1000000-0001-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000001', 'Mother Dairy Classic Dahi Cup', 'Mother Dairy', 'Pure fresh rich setting curd cup', '400 g', '400g Cup', '8901648002011', 45.00, true),
    ('d1000000-0001-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000001', 'Amul Processed Cheese Slices', 'Amul', 'Convenient processed cheese slices for sandwiches', '200 g', '10 Slices Pack', '8901262050010', 145.00, true),
    ('d1000000-0001-0000-0000-000000000010', 'c1000000-0000-0000-0000-000000000001', 'Amul Processed Cheese Cubes', 'Amul', 'Individually wrapped creamy processed cheese cubes', '200 g', '8 Cubes Box', '8901262050027', 135.00, true),
    ('d1000000-0001-0000-0000-000000000011', 'c1000000-0000-0000-0000-000000000001', 'Nestlé Everyday Dairy Whitener', 'Nestlé', 'Specialized milk powder for richer tasting tea and coffee', '400 g', '400g Pouch', '8901058852354', 240.00, true),

    -- --- CATEGORY 2: Grocery ---
    ('d1000000-0002-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000002', 'Tata Salt Vacuum Evaporated Iodized Salt', 'Tata Salt', 'Desh Ka Namak with guaranteed iodine quality', '1 kg', '1 kg Packet', '8901011000112', 28.00, true),
    ('d1000000-0002-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000002', 'Catch Table Salt Sprinkler', 'Catch', 'Free flowing dining table salt rotary sprinkler', '200 g', '200g Dispenser', '8901192100014', 35.00, true),
    ('d1000000-0002-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000002', 'Madhur Pure & Hygienic Refined Sugar', 'Madhur', 'Sulphur-free sparkling white crystal sugar', '1 kg', '1 kg Polybag', '8906010040018', 55.00, true),
    ('d1000000-0002-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000002', 'Organic Tattva Natural Jaggery Powder', 'Organic Tattva', 'Chemical-free unrefined healthy jaggery / gur powder', '500 g', '500g Pouch', '8906055440125', 75.00, true),
    ('d1000000-0002-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000002', '24 Mantra Organic Traditional Jaggery Block', '24 Mantra', 'Pure sugarcane jaggery block free from synthetic agents', '500 g', '500g Block', '8904083501201', 65.00, true),
    ('d1000000-0002-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000002', 'Weikfield Double Action Baking Powder', 'Weikfield', 'Essential rising agent for cakes, dhoklas, and bakes', '100 g', '100g Container', '8901808000125', 40.00, true),
    ('d1000000-0002-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000002', 'Everest Kasoori Methi', 'Everest', 'Aromatic dried fenugreek leaves for curries and parathas', '50 g', '50g Box', '8901786080018', 38.00, true),
    ('d1000000-0002-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000002', 'Ching''s Secret Dark Soy Sauce', 'Ching''s Secret', 'Rich authentic Chinese dark seasoning sauce', '200 g', '200g Bottle', '8901595851410', 55.00, true),

    -- --- CATEGORY 3: Staples ---
    ('d1000000-0003-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000003', 'Aashirvaad Shudh Chakki Whole Wheat Atta', 'Aashirvaad', '100% pure whole wheat stone ground flour for soft rotis', '5 kg', '5 kg Bag', '8901030383128', 245.00, true),
    ('d1000000-0003-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000003', 'Aashirvaad Shudh Chakki Whole Wheat Atta', 'Aashirvaad', 'Family value pack of stone ground whole wheat flour', '10 kg', '10 kg Bag', '8901030383135', 465.00, true),
    ('d1000000-0003-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000003', 'Fortune Chakki Fresh Atta', 'Fortune', 'Traditional chakki ground wheat flour with dietary fiber', '5 kg', '5 kg Bag', '8906007281202', 225.00, true),
    ('d1000000-0003-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000003', 'Daawat Rozana Super Basmati Rice', 'Daawat', 'Aromatic medium-long grain basmati rice for daily meals', '5 kg', '5 kg Bag', '8901537005118', 440.00, true),
    ('d1000000-0003-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000003', 'India Gate Basmati Rice Feast Rozzana', 'India Gate', 'Fluffy aged basmati rice with slender grains', '5 kg', '5 kg Bag', '8901410141018', 485.00, true),
    ('d1000000-0003-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000003', 'Fortune Special Biryani Basmati Rice', 'Fortune', 'Extra long grain aged basmati rice for royal biryanis', '1 kg', '1 kg Pouch', '8906007283404', 145.00, true),
    ('d1000000-0003-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000003', 'Rajdhani Fine Sooji (Semolina)', 'Rajdhani', 'Coarse purified wheat middlings for halwa, upma, rava dosa', '500 g', '500g Pouch', '8906015501019', 38.00, true),
    ('d1000000-0003-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000003', 'Rajdhani Refined Maida Flour', 'Rajdhani', 'Super fine white wheat flour for naans, samosas, and pastries', '500 g', '500g Pouch', '8906015501026', 36.00, true),
    ('d1000000-0003-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000003', 'Aashirvaad Pure Chana Dal Besan', 'Aashirvaad', '100% pure chickpea gram flour for pakoras, laddoos, kadhi', '500 g', '500g Pouch', '8901030385412', 65.00, true),

    -- --- CATEGORY 4: Pulses ---
    ('d1000000-0004-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000004', 'Tata Sampann Unpolished Toor / Arhar Dal', 'Tata Sampann', 'Naturally wholesome protein rich unpolished pigeon pea dal', '1 kg', '1 kg Pouch', '8901011003410', 175.00, true),
    ('d1000000-0004-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000004', 'Tata Sampann Unpolished Moong Dal Split', 'Tata Sampann', 'Yellow split moong dal with retained essential nutrients', '1 kg', '1 kg Pouch', '8901011003427', 165.00, true),
    ('d1000000-0004-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000004', 'Tata Sampann Unpolished Chana Dal', 'Tata Sampann', 'Unpolished split Bengal gram dal with high dietary fiber', '1 kg', '1 kg Pouch', '8901011003434', 120.00, true),
    ('d1000000-0004-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000004', 'Tata Sampann Unpolished Masoor Malka Dal', 'Tata Sampann', 'Split red lentils for quick-cooking daily dal', '1 kg', '1 kg Pouch', '8901011003441', 130.00, true),
    ('d1000000-0004-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000004', 'Tata Sampann Unpolished Urad Dal Whole', 'Tata Sampann', 'Whole black gram lentils for dal makhani and vada batters', '1 kg', '1 kg Pouch', '8901011003458', 180.00, true),
    ('d1000000-0004-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000004', 'Fortune Premium Chitra Rajma', 'Fortune', 'Fine quality speckled kidney beans for authentic Punjabi curry', '500 g', '500g Pouch', '8906007284104', 85.00, true),
    ('d1000000-0004-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000004', '24 Mantra Organic Kabuli Chana', '24 Mantra', 'Big white chickpeas for chhole bhature', '500 g', '500g Pouch', '8904083502314', 95.00, true),
    ('d1000000-0004-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000004', 'Rajdhani Desi Kala Chana', 'Rajdhani', 'Small brown chickpeas for dry masala chana and sprouts', '500 g', '500g Pouch', '8906015502122', 60.00, true),

    -- --- CATEGORY 5: Spices ---
    ('d1000000-0005-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000005', 'Everest Turmeric Powder (Haldi)', 'Everest', 'Pure Salem turmeric powder with vibrant colour and curcumin', '200 g', '200g Box', '8901786010015', 68.00, true),
    ('d1000000-0005-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000005', 'Everest Tikhalal Hot Chilli Powder', 'Everest', 'Fiery pungent Indian red chilli powder for rich gravies', '200 g', '200g Box', '8901786020014', 115.00, true),
    ('d1000000-0005-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000005', 'Everest Coriander Powder (Dhaniya)', 'Everest', 'Freshly ground aromatic green coriander powder', '200 g', '200g Box', '8901786030013', 72.00, true),
    ('d1000000-0005-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000005', 'Everest Garam Masala Blend', 'Everest', 'Classic 13-spice aromatic blend for all Indian dishes', '100 g', '100g Box', '8901786040012', 88.00, true),
    ('d1000000-0005-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000005', 'MDH Kitchen King Masala', 'MDH', 'The all-purpose spice wonder for vegetable curries and paneer', '100 g', '100g Box', '8901048001014', 86.00, true),
    ('d1000000-0005-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000005', 'MDH Chana Masala', 'MDH', 'Special spice concoction for authentic Amritsari Chana', '100 g', '100g Box', '8901048002011', 84.00, true),
    ('d1000000-0005-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000005', 'MDH Deggi Mirch Natural Colour Powder', 'MDH', 'Mild Kashmiri red pepper blend for rich natural red curry gravies', '100 g', '100g Box', '8901048003018', 95.00, true),
    ('d1000000-0005-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000005', 'Catch Whole Cumin Seeds (Jeera)', 'Catch', 'Prime aromatic whole cumin seeds for tempering and tadka', '100 g', '100g Pouch', '8901192102018', 85.00, true),
    ('d1000000-0005-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000005', 'Everest Pav Bhaji Masala', 'Everest', 'Secret blend for Mumbai street-style butter pav bhaji', '100 g', '100g Box', '8901786050011', 80.00, true),
    ('d1000000-0005-0000-0000-000000000010', 'c1000000-0000-0000-0000-000000000005', 'Everest Chat Masala', 'Everest', 'Zesty tangy sprinkle for fruits, salads, and chaats', '100 g', '100g Box', '8901786060010', 75.00, true),

    -- --- CATEGORY 6: Oil ---
    ('d1000000-0006-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000006', 'Fortune Sunlite Refined Sunflower Oil', 'Fortune', 'Light non-sticky cooking oil enriched with Vitamins A & D', '1 Litre', '1L Pouch', '8906007280014', 135.00, true),
    ('d1000000-0006-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000006', 'Fortune Sunlite Refined Sunflower Oil', 'Fortune', 'Family saver 5L jar with sturdy pouring spout', '5 Litre', '5L Jerrycan', '8906007280052', 690.00, true),
    ('d1000000-0006-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000006', 'Fortune Kachi Ghani Pure Mustard Oil', 'Fortune', 'Traditional cold-pressed pungent mustard oil for pickles and curries', '1 Litre', '1L Bottle', '8906007281011', 165.00, true),
    ('d1000000-0006-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000006', 'Saffola Gold Pro Healthy Lifestyle Edible Oil', 'Saffola', 'Dual seed technology with natural antioxidants for heart health', '1 Litre', '1L Pouch', '8901088001012', 155.00, true),
    ('d1000000-0006-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000006', 'Dhara Health Refined Sunflower Oil', 'Dhara', 'Low absorb technology refined cooking oil', '1 Litre', '1L Pouch', '8901648003018', 140.00, true),
    ('d1000000-0006-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000006', 'Amul Pure Desi Ghee', 'Amul', 'Granular golden traditional clarified butter made from fresh cream', '1 Litre', '1L Tin', '8901262060019', 675.00, true),
    ('d1000000-0006-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000006', 'Patanjali Cow Ghee Pure', 'Patanjali', 'Traditional pure cow milk clarified butter', '1 Litre', '1L Carton', '8904109450018', 620.00, true),
    ('d1000000-0006-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000006', 'Mother Dairy Pure Buffalo Ghee', 'Mother Dairy', 'Aromatic rich granular ghee for sweets and rotis', '1 Litre', '1L Carton', '8901648004015', 630.00, true),

    -- --- CATEGORY 7: Beverages ---
    ('d1000000-0007-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000007', 'Tata Tea Gold Black Tea', 'Tata Tea', 'Fine Assam CTC tea with 15% gently rolled long tea leaves', '500 g', '500g Pouch', '8901011001010', 310.00, true),
    ('d1000000-0007-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000007', 'Brooke Bond Red Label Tea', 'Brooke Bond', 'Swad Apnepan Ka classic strength black tea', '500 g', '500g Pouch', '8901030010017', 280.00, true),
    ('d1000000-0007-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000007', 'Wagh Bakri Premium Leaf Tea', 'Wagh Bakri', 'Renowned brisk brew and rich colour tea leaves', '500 g', '500g Pouch', '8901512001012', 295.00, true),
    ('d1000000-0007-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000007', 'Brooke Bond Taj Mahal Tea', 'Taj Mahal', 'Exquisite Darjeeling & Assam blended gourmet tea', '250 g', '250g Carton', '8901030010024', 210.00, true),
    ('d1000000-0007-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000007', 'Nescafé Classic 100% Pure Instant Coffee', 'Nescafé', 'Signature robust coffee beans aroma for rich morning cups', '100 g', '100g Glass Jar', '8901058001011', 340.00, true),
    ('d1000000-0007-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000007', 'Bru Instant Coffee Chicory Blend', 'Bru', 'Authentic South Indian aromatic coffee with 30% chicory', '100 g', '100g Pouch', '8901030020016', 210.00, true),
    ('d1000000-0007-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000007', 'Cadbury Bournvita Chocolate Health Drink', 'Bournvita', 'Malted chocolate drink with Vitamin D, Iron, and Calcium', '500 g', '500g Refill Pack', '8901233010012', 245.00, true),
    ('d1000000-0007-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000007', 'Hamdard Rooh Afza Sharbat Syrup', 'Rooh Afza', 'Herbal cooling refresher rose concentrate for falooda & lassi', '750 ml', '750ml Bottle', '8901450001013', 175.00, true),
    ('d1000000-0007-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000007', 'Real Fruit Power Mixed Fruit Juice', 'Real', 'Delicious natural mixed fruit beverage with no added preservatives', '1 Litre', '1L Tetra Pak', '8901207010017', 120.00, true),

    -- --- CATEGORY 8: Snacks ---
    ('d1000000-0008-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000008', 'Haldiram''s Nagpur Bhujia Sev', 'Haldiram''s', 'Crispy spicy moth flour and besan strings seasoned with spices', '400 g', '400g Pouch', '8904004400019', 115.00, true),
    ('d1000000-0008-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000008', 'Haldiram''s Aloo Bhujia', 'Haldiram''s', 'Tempting crispy potato & mint namkeen snack', '400 g', '400g Pouch', '8904004400026', 120.00, true),
    ('d1000000-0008-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000008', 'Haldiram''s All-In-One Mixture', 'Haldiram''s', 'Crunchy melange of nuts, sev, cornflakes, and lentils', '400 g', '400g Pouch', '8904004400033', 125.00, true),
    ('d1000000-0008-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000008', 'Bikaji Rajasthani Bhujia', 'Bikaji', 'Authentic Bikaneri spicy crunchy dew bean bhujia', '400 g', '400g Pouch', '8906008681018', 110.00, true),
    ('d1000000-0008-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000008', 'Lay''s India''s Magic Masala Potato Chips', 'Lay''s', 'Crispy thinly sliced golden potatoes tossed in hot spices', '50 g', '50g Packet', '8901491100010', 20.00, true),
    ('d1000000-0008-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000008', 'Lay''s Spanish Tomato Tango Chips', 'Lay''s', 'Sweet and tangy tomato flavoured crispy chips', '50 g', '50g Packet', '8901491100027', 20.00, true),
    ('d1000000-0008-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000008', 'Kurkure Masala Munch', 'Kurkure', 'Tedha hai par mera hai spicy crunchy corn puffs', '82 g', '82g Packet', '8901491200017', 20.00, true),
    ('d1000000-0008-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000008', 'Bingo! Tedhe Medhe Masala Tadka', 'Bingo!', 'Spindle shape crunchy snack loaded with Indian chatpata spices', '90 g', '90g Packet', '8901030381018', 20.00, true),
    ('d1000000-0008-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000008', 'Act II Golden Sizzle Butter Microwave Popcorn', 'Act II', 'Hot ready-to-pop savory buttered corn kernels', '85 g', '85g Packet', '8901512002019', 40.00, true),
    ('d1000000-0008-0000-0000-000000000010', 'c1000000-0000-0000-0000-000000000008', 'Cadbury Dairy Milk Chocolate Bar', 'Cadbury', 'Classic creamy smooth milk chocolate bar', '50 g', '50g Bar', '8901233020011', 45.00, true),

    -- --- CATEGORY 9: Biscuits ---
    ('d1000000-0009-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000009', 'Parle-G Original Glucose Biscuits', 'Parle', 'India''s favourite energy snack and tea companion', '800 g', '800g Family Pack', '8901719101018', 85.00, true),
    ('d1000000-0009-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000009', 'Parle Monaco Classic Salted Crackers', 'Parle', 'Light salty crispy crackers for quick topping bites', '200 g', '200g Pack', '8901719102015', 35.00, true),
    ('d1000000-0009-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000009', 'Parle Krackjack Sweet & Salty Biscuits', 'Parle', 'The delightful balance of sweet crunch and mild salt', '200 g', '200g Pack', '8901719103012', 35.00, true),
    ('d1000000-0009-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000009', 'Parle Hide & Seek Chocolate Chip Cookies', 'Parle', 'Crispy dark cookies embedded with rich chocolate chips', '120 g', '120g Pack', '8901719104019', 40.00, true),
    ('d1000000-0009-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000009', 'Britannia Good Day Rich Cashew Cookies', 'Britannia', 'Smile cookies loaded with toasted cashew nuts and butter', '200 g', '200g Pack', '8901063010014', 45.00, true),
    ('d1000000-0009-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000009', 'Britannia Marie Gold Crisp Tea Biscuits', 'Britannia', 'Light and wholesome wheat biscuits designed to dip in tea', '250 g', '250g Pack', '8901063020013', 38.00, true),
    ('d1000000-0009-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000009', 'Britannia Bourbon Chocolate Cream Sandwich', 'Britannia', 'Sugar sprinkled crispy chocolate biscuits with dark chocolate cream', '150 g', '150g Pack', '8901063030012', 35.00, true),
    ('d1000000-0009-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000009', 'Sunfeast Dark Fantasy Choco Fills', 'Sunfeast', 'Indulgent baked crunchy cookies with molten chocolate core', '300 g', '300g Box', '8901030382015', 150.00, true),
    ('d1000000-0009-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000009', 'Oreo Original Vanilla Cream Sandwich Biscuits', 'Oreo', 'Dark cocoa cookie biscuits with sweet smooth vanilla creme', '120 g', '120g Pack', '8901233030010', 35.00, true),

    -- --- CATEGORY 10: Breakfast ---
    ('d1000000-0010-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000010', 'Kellogg''s Original Corn Flakes', 'Kellogg''s', 'Golden toasted whole corn flakes enriched with iron and vitamins', '475 g', '475g Carton', '8901499010014', 210.00, true),
    ('d1000000-0010-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000010', 'Kellogg''s Chocos Crunchy Chocolate Wheat Cereal', 'Kellogg''s', 'Fun chocolatey scoops made with wholegrain wheat for milk bowls', '385 g', '385g Carton', '8901499020013', 195.00, true),
    ('d1000000-0010-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000010', 'Saffola Masala Oats Classic Masala', 'Saffola', 'Spicy savory rolled oats with carrots, peas, and Indian herbs', '400 g', '400g Pouch', '8901088002019', 165.00, true),
    ('d1000000-0010-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000010', 'Quaker Rolled Oats 100% Wholegrain', 'Quaker', 'Natural fiber whole oats for heart wellness porridge bowls', '1 kg', '1 kg Pouch', '8901491300014', 199.00, true),
    ('d1000000-0010-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000010', 'MTR Instant Rava Idli Ready Mix', 'MTR', 'Ready batter mix for fluffy south Indian semolina idlis', '500 g', '500g Pouch', '8901042970019', 125.00, true),
    ('d1000000-0010-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000010', 'MTR Ready Breakfast Upma Mix', 'MTR', 'Wholesome seasoned breakfast semolina porridge ready in 5 mins', '500 g', '500g Pouch', '8901042970026', 115.00, true),
    ('d1000000-0010-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000010', 'Dabur 100% Pure Honey Squeezy', 'Dabur', 'Natural pure sundarban forest honey with immunity goodness', '500 g', '500g Squeezy Bottle', '8901207020016', 230.00, true),
    ('d1000000-0010-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000010', 'Kissan Fresh Tomato Ketchup', 'Kissan', 'Made with 100% real juicy vine-ripened Indian tomatoes', '950 g', '950g Doypack', '8901030030015', 125.00, true),
    ('d1000000-0010-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000010', 'Kissan Mixed Fruit Jam', 'Kissan', 'Classic 8-fruit medley spread for toasts and parathas', '500 g', '500g Glass Jar', '8901030030022', 160.00, true),

    -- --- CATEGORY 11: Personal Care ---
    ('d1000000-0011-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000011', 'Dettol Original Bathing Soap Bar', 'Dettol', '100% better protection against germs with classic pine fragrance', '125 g', 'Pack of 4 (500g)', '8901396110014', 195.00, true),
    ('d1000000-0011-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000011', 'Dove Cream Beauty Bathing Bar', 'Dove', 'Formulated with 1/4th moisturizing cream for velvety soft skin', '100 g', 'Pack of 3 (300g)', '8901030040014', 220.00, true),
    ('d1000000-0011-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000011', 'Colgate Strong Teeth Dental Cream Toothpaste', 'Colgate', 'Calcium boost toothpaste for cavity protection and strong enamel', '300 g', 'Saver Pack (300g)', '8901314010013', 190.00, true),
    ('d1000000-0011-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000011', 'CloseUp Everfresh Red Hot Gel Toothpaste', 'CloseUp', 'Anti-bacterial mouthwash formula for 12-hour fresh breath', '150 g', '150g Tube', '8901030050013', 115.00, true),
    ('d1000000-0011-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000011', 'Head & Shoulders Cool Menthol Anti-Dandruff Shampoo', 'Head & Shoulders', 'Invigorating menthol shampoo cleans scalp and eliminates flakes', '340 ml', '340ml Bottle', '8901314020012', 340.00, true),
    ('d1000000-0011-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000011', 'Parachute 100% Pure Coconut Hair Oil', 'Parachute', 'Deep conditioning pure coconut oil pressed from finest copras', '300 ml', '300ml Bottle', '8901088003016', 135.00, true),
    ('d1000000-0011-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000011', 'Nivea Soft Light All-Season Moisturising Cream', 'Nivea', 'Non-greasy quick absorbing cream with Vitamin E and Jojoba oil', '100 ml', '100ml Tub', '8901053010018', 199.00, true),
    ('d1000000-0011-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000011', 'Dettol Disinfectant Antiseptic Liquid', 'Dettol', 'Proven first aid antiseptic for cuts, bites, and personal hygiene', '550 ml', '550ml Bottle', '8901396120013', 210.00, true),

    -- --- CATEGORY 12: Home Care ---
    ('d1000000-0012-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000012', 'Godrej aer pocket Bathroom Fragrance Morning Misty', 'Godrej aer', 'Unique power gel technology bathroom freshener that lasts 30 days', '10 g', '10g Pocket', '8901023010017', 65.00, true),
    ('d1000000-0012-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000012', 'Odonil Room Air Freshener Mystic Lavender', 'Odonil', 'Nature-inspired soothing lavender fragrance block for bedrooms', '50 g', '50g Block', '8901207030015', 55.00, true),
    ('d1000000-0012-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000012', 'Goodknight Gold Flash Mosquito Liquid Refill', 'Goodknight', 'Twin saver pack liquid repellent for instant mosquito knockdown', '45 ml', 'Pack of 2', '8901023020016', 150.00, true),
    ('d1000000-0012-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000012', 'Hit Flying Insect Killer Black Hit Spray', 'Hit', 'Aerosol spray to target dangerous dengue and malaria mosquitoes', '400 ml', '400ml Spray Can', '8901023030015', 230.00, true),
    ('d1000000-0012-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000012', 'Hit Crawling Cockroach Killer Red Hit Spray', 'Hit', 'Deep reach nozzle spray killing hidden cockroaches in corners', '400 ml', '400ml Spray Can', '8901023040014', 240.00, true),
    ('d1000000-0012-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000012', 'Mangaldeep Temple Sandalwood Agarbatti', 'Mangaldeep', 'Divine fragrant pooja incense sticks with long lasting aroma', '100 sticks', 'Zipper Pack', '8901030384019', 65.00, true),
    ('d1000000-0012-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000012', 'Cycle Pure Three-In-One Agarbatti Pack', 'Cycle', 'Traditional Indian temple incense sticks trio fragrance', '120 g', '120g Box', '8901648005012', 60.00, true),

    -- --- CATEGORY 13: Cleaning ---
    ('d1000000-0013-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000013', 'Surf Excel Easy Wash Detergent Powder', 'Surf Excel', 'Effortlessly removes tough oil, tea, curry stains like magic', '1 kg', '1 kg Bag', '8901030060012', 140.00, true),
    ('d1000000-0013-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000013', 'Surf Excel Matic Top Load Liquid Detergent', 'Surf Excel', 'Special low-foam liquid detergent for high washing machine care', '1 Litre', '1L Pouch', '8901030060029', 225.00, true),
    ('d1000000-0013-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000013', 'Ariel Complete Detergent Washing Powder', 'Ariel', 'Deep down cleaning power with freshness technology', '1 kg', '1 kg Bag', '8901314030011', 155.00, true),
    ('d1000000-0013-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000013', 'Vim Lemon Dishwash Liquid Gel', 'Vim', 'Power of 100 lemons cuts grease in one spoon on oily utensils', '750 ml', '750ml Pouch', '8901030070011', 145.00, true),
    ('d1000000-0013-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000013', 'Vim Dishwash Bar with Pudina Extracts', 'Vim', 'Long-lasting dish soap bar that eliminates greasy foul smells', '300 g', 'Pack of 3 (900g)', '8901030070028', 65.00, true),
    ('d1000000-0013-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000013', 'Scotch-Brite Heavy Duty Scrub Sponge', 'Scotch-Brite', 'Dual-action nylon scrub pad bonded with absorbent sponge', 'Pack of 3', '3 Units', '8901361010011', 85.00, true),
    ('d1000000-0013-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000013', 'Harpic Power Plus Disinfectant Toilet Cleaner', 'Harpic', 'Thick blue liquid removes 99.9% germs and hard yellow stains', '1 Litre', '1L Bottle', '8901396130012', 195.00, true),
    ('d1000000-0013-0000-0000-000000000008', 'c1000000-0000-0000-0000-000000000013', 'Lizol Disinfectant Floor Cleaner Citrus', 'Lizol', 'Safe surface cleaner with fresh fragrance killing 99.99% bacteria', '1 Litre', '1L Bottle', '8901396140011', 215.00, true),
    ('d1000000-0013-0000-0000-000000000009', 'c1000000-0000-0000-0000-000000000013', 'Colin Glass & Household Surface Cleaner Spray', 'Colin', 'Streak-free shine formula for glass tables, mirrors, and windshields', '500 ml', '500ml Trigger Spray', '8901396150010', 110.00, true),

    -- --- CATEGORY 14: Baby Care ---
    ('d1000000-0014-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000014', 'Pampers All-Round Protection Diaper Pants (L)', 'Pampers', 'Anti-rash lotion infused soft elastic diaper pants (9-14 kg)', '36 Pants', '36 Count Pack', '8901314040010', 540.00, true),
    ('d1000000-0014-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000014', 'MamyPoko Pants Extra Absorb Diaper (L)', 'MamyPoko', 'Criss-cross absorbent sheet diaper for overnight dryness', '34 Pants', '34 Count Pack', '8901410151017', 510.00, true),
    ('d1000000-0014-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000014', 'Johnson''s Baby No More Tears Shampoo', 'Johnson''s', 'Ultra-mild soap-free formula gentle to baby''s delicate eyes', '200 ml', '200ml Bottle', '8901012010011', 195.00, true),
    ('d1000000-0014-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000014', 'Johnson''s Gentle Baby Powder', 'Johnson''s', 'Protects baby''s skin against friction and unwanted wetness', '200 g', '200g Dispenser', '8901012020010', 180.00, true),
    ('d1000000-0014-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000014', 'Himalaya Baby Daily Massage Oil', 'Himalaya', 'Nourishing olive oil and winter cherry blend for baby skin glow', '200 ml', '200ml Bottle', '8901138830012', 175.00, true),
    ('d1000000-0014-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000014', 'Pampers Fresh Clean Baby Wet Wipes', 'Pampers', 'Dermatologically tested soft water wipes with aloe vera', '72 Wipes', '72 Count Pack', '8901314050019', 165.00, true),
    ('d1000000-0014-0000-0000-000000000007', 'c1000000-0000-0000-0000-000000000014', 'Nestlé Cerelac Wheat Apple Baby Cereal Stage 1', 'Nestlé', 'Fortified nutritious complementary food for infants from 6 months', '300 g', '300g Carton', '8901058860014', 285.00, true),

    -- --- CATEGORY 15: Bakery ---
    ('d1000000-0015-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000015', 'Britannia 100% Whole Wheat Bread', 'Britannia', 'Zero maida wholesome brown sliced loaf for healthy toasts', '400 g', '400g Loaf', '8901063040011', 45.00, true),
    ('d1000000-0015-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000015', 'Harvest Gold White Sandwich Bread', 'Harvest Gold', 'Extra soft fresh milk white bread for sandwiches', '400 g', '400g Loaf', '8901410161015', 35.00, true),
    ('d1000000-0015-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000015', 'Britannia Fresh Soft Pav Buns', 'Britannia', 'Pillowy soft authentic bakery buns for pav bhaji and vada pav', 'Pack of 6', '6 Pavs Pack', '8901063050010', 30.00, true),
    ('d1000000-0015-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000015', 'Britannia Bake Rusk Crispy Toasts', 'Britannia', 'Twice-baked cardamom infused crunchy wheat toasts for chai', '300 g', '300g Pack', '8901063060019', 60.00, true),
    ('d1000000-0015-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000015', 'Britannia Fruity Rich Tea Cake Slices', 'Britannia', 'Moist spongy cake baked with candied fruit bits', '120 g', '120g Pack', '8901063070018', 30.00, true),
    ('d1000000-0015-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000015', 'English Oven Artisanal Garlic Loaf', 'English Oven', 'Pre-sliced oven fresh bread infused with roasted garlic & butter', '250 g', '250g Pack', '8906055440217', 60.00, true),

    -- --- CATEGORY 16: Household ---
    ('d1000000-0016-0000-0000-000000000001', 'c1000000-0000-0000-0000-000000000016', 'Duracell Ultra Alkaline AA Batteries', 'Duracell', '100% long-lasting power batteries for wall clocks & remotes', 'Pack of 4', '4 Batteries Pack', '8901314060018', 180.00, true),
    ('d1000000-0016-0000-0000-000000000002', 'c1000000-0000-0000-0000-000000000016', 'Duracell AAA Alkaline Batteries', 'Duracell', 'High performance AAA cells for TV & AC remotes', 'Pack of 4', '4 Batteries Pack', '8901314070017', 180.00, true),
    ('d1000000-0016-0000-0000-000000000003', 'c1000000-0000-0000-0000-000000000016', 'Origami Soft 2-Ply Kitchen Paper Towel Rolls', 'Origami', 'Super absorbent food contact safe kitchen paper towels', '2 Rolls', '2 Jumbo Rolls Pack', '8901648006019', 120.00, true),
    ('d1000000-0016-0000-0000-000000000004', 'c1000000-0000-0000-0000-000000000016', 'Hindalco Freshwrap Aluminium Kitchen Food Foil', 'Hindalco', 'Food grade 11-micron thick foil locks in rotis aroma & warmth', '18 Metres', '18m Roll Box', '8901361020010', 140.00, true),
    ('d1000000-0016-0000-0000-000000000005', 'c1000000-0000-0000-0000-000000000016', 'Scotch-Brite Microfiber Multi-Surface Kitchen Cloth', 'Scotch-Brite', 'Non-scratch streak-free absorbent microfiber cloth for slabs', 'Pack of 3', '3 Cloths Pack', '8901361030019', 165.00, true),
    ('d1000000-0016-0000-0000-000000000006', 'c1000000-0000-0000-0000-000000000016', 'Cleanwrap Food Cling Film Wrap Roll', 'Cleanwrap', 'Microwave safe transparent stretch wrap keeping food fresh', '30 Metres', '30m Box', '8901648007016', 115.00, true)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    brand = EXCLUDED.brand,
    description = EXCLUDED.description,
    unit = EXCLUDED.unit,
    pack_size = EXCLUDED.pack_size,
    barcode = EXCLUDED.barcode,
    suggested_price = EXCLUDED.suggested_price,
    is_active = EXCLUDED.is_active;

-- ==============================================================================
-- 3. Seed Demo Profiles (Customer, Multi-Shop Merchant, and Platform Admin)
-- ==============================================================================

INSERT INTO public.profiles (id, auth_user_id, full_name, phone, email, role, avatar_url)
VALUES
    -- Demo Merchant Profile: Rajesh Sharma (owns multiple shops)
    ('a0000000-0000-0000-0000-000000000001', NULL, 'Rajesh Sharma', '+91 98290 12345', 'rajesh.merchant@multistore.in', 'merchant', 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&fit=crop'),
    -- Demo Customer Profile: Priya Verma
    ('a0000000-0000-0000-0000-000000000002', NULL, 'Priya Verma', '+91 98290 54321', 'priya.customer@multistore.in', 'customer', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&fit=crop'),
    -- Demo Platform Admin Profile: MultiStore Ops
    ('a0000000-0000-0000-0000-000000000003', NULL, 'MultiStore Super Admin', '+91 98290 99999', 'admin@multistore.in', 'admin', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&fit=crop')
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- 4. Seed Multi-Shop Data
-- ARCHITECTURE RULE VERIFICATION: ONE MERCHANT OWNS MULTIPLE SHOPS
-- Both shops below have owner_id = 'a0000000-0000-0000-0000-000000000001' (Rajesh Sharma)
-- ==============================================================================

INSERT INTO public.shops (
    id,
    owner_id,
    name,
    description,
    category,
    phone,
    address,
    area,
    city,
    state,
    pincode,
    latitude,
    longitude,
    opening_time,
    closing_time,
    is_open,
    is_accepting_orders,
    logo_url,
    cover_image_url
)
VALUES
    -- Shop 1 owned by Rajesh Sharma: Shree Dairy & Daily Fresh
    (
        'b0000000-0000-0000-0000-000000000001',
        'a0000000-0000-0000-0000-000000000001',
        'Shree Dairy & Fresh Mart',
        'Pure pasteurised milk, daily fresh paneer, dahi, and morning bakery staples',
        'Dairy',
        '+91 98290 12345',
        'Shop 4, Market Complex, Sector 7',
        'Sector 7',
        'Jodhpur',
        'Rajasthan',
        '342001',
        26.2389,
        73.0243,
        '06:30:00',
        '22:00:00',
        true,
        true,
        '/shops/shree-dairy-logo.png',
        'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&fit=crop'
    ),
    -- Shop 2 ALSO owned by Rajesh Sharma: Mahesh Kirana & Super Market
    (
        'b0000000-0000-0000-0000-000000000002',
        'a0000000-0000-0000-0000-000000000001',
        'Mahesh Kirana & Super Market',
        'Complete range of daily groceries, pulses, spices, edible oils, and personal care',
        'Kirana',
        '+91 98290 67890',
        'Corner Plot 12, Main Bazaar Road, Shastri Nagar',
        'Shastri Nagar',
        'Jodhpur',
        'Rajasthan',
        '342003',
        26.2718,
        73.0189,
        '07:30:00',
        '22:30:00',
        true,
        true,
        '/shops/mahesh-kirana-logo.png',
        'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&fit=crop'
    )
ON CONFLICT (id) DO NOTHING;

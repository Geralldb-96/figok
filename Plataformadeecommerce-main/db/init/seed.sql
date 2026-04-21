-- ============================================
-- CATEGORÍAS
-- ============================================
INSERT INTO categorias (nombre, descripcion) VALUES
('Computadores', 'Portátiles y equipos de escritorio'),
('Accesorios', 'Teclados, mouse, audífonos y gadgets'),
('Componentes', 'Hardware interno y almacenamiento'),
('Periféricos', 'Monitores, impresoras y equipos externos'),
('Gaming', 'Equipos y accesorios para gamers');

-- ============================================
-- USUARIOS
-- ============================================
INSERT INTO usuarios
(nombre, apellido, correo, contrasena, telefono, direccion, rol)
VALUES
('Geraldine', 'Rojas', 'geraldine@tienda.com', '123456', '3001111111', 'Bogotá', 'admin'),
('Carlos', 'Perez', 'carlos@tienda.com', '123456', '3002222222', 'Medellín', 'cliente'),
('Laura', 'Gomez', 'laura@tienda.com', '123456', '3003333333', 'Cali', 'cliente'),
('Andres', 'Martinez', 'andres@tienda.com', '123456', '3004444444', 'Barranquilla', 'cliente'),
('Sofia', 'Ramirez', 'sofia@tienda.com', '123456', '3005555555', 'Cartagena', 'cliente'),
('Juan', 'Torres', 'juan@tienda.com', '123456', '3006666666', 'Bucaramanga', 'cliente'),
('Valentina', 'Castro', 'valentina@tienda.com', '123456', '3007777777', 'Pereira', 'cliente');

-- ============================================
-- PRODUCTOS
-- ============================================
INSERT INTO productos
(nombre, descripcion, precio, stock, marca, imagen_url, id_categoria)
VALUES
('Asus VivoBook 15', 'Laptop Ryzen 5 8GB RAM 512GB SSD', 2800000, 10, 'Asus', '/Imagenes/asus_vivobook.png', 1),
('HP Pavilion 14', 'Laptop Intel i5 11va generación', 3200000, 8, 'HP', '/Imagenes/hp_pavilion.png', 1),
('Lenovo IdeaPad 3', 'Laptop Ryzen 5 12GB RAM', 2900000, 7, 'Lenovo', '/Imagenes/lenovo_ideapad.png', 1),
('Dell Inspiron 15', 'Laptop Intel i7 16GB RAM', 3800000, 5, 'Dell', '/Imagenes/dell_inspiron.png', 1),
('MacBook Air M1', 'Laptop Apple chip M1', 4500000, 6, 'Apple', '/Imagenes/macbook_air.png', 1),

('Audífonos Bluetooth Sony', 'Cancelación de ruido', 450000, 20, 'Sony', '/Imagenes/audifonos_sony.png', 2),
('Mouse Logitech MX Master', 'Mouse ergonómico', 380000, 25, 'Logitech', '/Imagenes/mouse_logitech.png', 2),
('Teclado Mecánico RGB', 'Teclado gamer RGB', 250000, 30, 'Redragon', '/Imagenes/teclado_mecanico.png', 2),
('Base Refrigerante Laptop', 'Base con ventiladores', 120000, 40, 'CoolerMaster', '/Imagenes/base_refrigerante.png', 2),
('Hub USB-C', 'Adaptador multipuerto', 90000, 50, 'Ugreen', '/Imagenes/hub_usb.png', 2),
('Tablet Samsung Tab A7', 'Pantalla 10.4 pulgadas', 900000, 10, 'Samsung', '/Imagenes/tablet_samsung.png', 2),
('iPad 9na Generación', 'Tablet Apple', 1800000, 5, 'Apple', '/Imagenes/ipad.png', 2),
('Smartwatch Xiaomi', 'Monitor de salud', 250000, 30, 'Xiaomi', '/Imagenes/smartwatch_xiaomi.png', 2),

('Memoria RAM 8GB DDR4', 'Kingston 2666MHz', 150000, 35, 'Kingston', '/Imagenes/ram_8gb.png', 3),
('Memoria RAM 16GB DDR4', 'Corsair 3200MHz', 220000, 30, 'Corsair', '/Imagenes/ram_16gb.png', 3),
('SSD 512GB NVMe', 'Alta velocidad', 280000, 25, 'Samsung', '/Imagenes/ssd_512gb.png', 3),
('SSD 1TB NVMe', 'Alto rendimiento', 400000, 20, 'WD', '/Imagenes/ssd_1tb.png', 3),
('RTX 4060', 'Tarjeta gráfica 8GB', 2200000, 4, 'Nvidia', '/Imagenes/rtx_4060.png', 3),
('Disco Externo 2TB', 'USB 3.0', 350000, 18, 'Seagate', '/Imagenes/disco_externo.png', 3),

('Monitor LG 24"', 'Full HD IPS', 650000, 10, 'LG', '/Imagenes/monitor_lg.png', 4),
('Monitor Samsung 27"', 'QHD Curvo', 1200000, 6, 'Samsung', '/Imagenes/monitor_samsung.png', 4),
('Impresora HP DeskJet', 'Multifuncional WiFi', 350000, 12, 'HP', '/Imagenes/impresora_hp.png', 4),
('Webcam Logitech C920', 'Full HD', 200000, 18, 'Logitech', '/Imagenes/webcam_logitech.png', 4),
('Parlantes Bluetooth', 'Sonido portátil', 180000, 22, 'JBL', '/Imagenes/parlantes_jbl.png', 4),
('Router WiFi 6', 'Alta velocidad', 420000, 12, 'TP-Link', '/Imagenes/router_wifi.png', 4),

('Mouse Gamer RGB', 'Alta precisión', 120000, 45, 'Redragon', '/Imagenes/mouse_gamer.png', 5),
('Teclado Gamer Mecánico', 'Switch RGB', 300000, 20, 'HyperX', '/Imagenes/teclado_gamer.png', 5),
('Silla Gamer', 'Ergonómica', 750000, 7, 'Corsair', '/Imagenes/silla_gamer.png', 5),
('Headset Gamer', 'Sonido 7.1', 220000, 25, 'Logitech', '/Imagenes/headset_gamer.png', 5),
('Control Xbox Series', 'Inalámbrico', 280000, 15, 'Microsoft', '/Imagenes/control_xbox.png', 5);

-- ============================================
-- CARRITOS
-- ============================================
INSERT INTO carritos (id_usuario, estado) VALUES
(2, 'activo'),
(3, 'activo'),
(4, 'activo');

-- ============================================
-- ITEMS DE CARRITO
-- ============================================
INSERT INTO carrito_items (id_carrito, id_producto, cantidad, precio_unitario) VALUES
(1, 1, 1, 2800000),
(1, 6, 2, 450000),
(2, 10, 1, 90000),
(3, 18, 1, 2200000);

-- ============================================
-- PEDIDOS
-- ============================================
INSERT INTO pedidos (id_usuario, total, estado, metodo_pago, direccion_envio) VALUES
(2, 3700000, 'pagado', 'tarjeta', 'Medellín'),
(3, 90000, 'pendiente', 'efectivo', 'Cali');

-- ============================================
-- DETALLE DE PEDIDOS
-- ============================================
INSERT INTO pedido_detalles (id_pedido, id_producto, cantidad, precio_unitario) VALUES
(1, 1, 1, 2800000),
(1, 6, 2, 450000),
(2, 10, 1, 90000);
USE shopmini;

INSERT INTO categories (name) VALUES
  ('Thời trang'),
  ('Điện tử'),
  ('Gia dụng'),
  ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic',        150000, 'https://placehold.co/400x300?text=Ao+thun',       'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.', 12, 1),
  ('Quần jean slim',       420000, 'https://placehold.co/400x300?text=Quan+jean',     'Quần jean co giãn nhẹ, ống đứng ôm vừa.',                  5, 1),
  ('Áo khoác hoodie',      350000, 'https://placehold.co/400x300?text=Hoodie',        'Áo khoác nỉ ngoại dày dặn, có mũ trùm.',                  10, 1),
  ('Tai nghe Bluetooth',   690000, 'https://placehold.co/400x300?text=Tai+nghe',      'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.',            0, 2),
  ('Chuột không dây',      245000, 'https://placehold.co/400x300?text=Chuot',         'Chuột không dây 2.4GHz, pin sạc tiện lợi.',               15, 2),
  ('Bàn phím cơ mini',     890000, 'https://placehold.co/400x300?text=Ban+phim',      'Bàn phím cơ layout 65%, switch êm, đèn nền LED.',          7, 2),
  ('Bình giữ nhiệt 500ml', 185000, 'https://placehold.co/400x300?text=Binh+giu+nhiet','Bình inox 304 giữ nóng lạnh 12 giờ.',                     20, 3),
  ('Đèn bàn học LED',      260000, 'https://placehold.co/400x300?text=Den+ban',       'Đèn LED chống cận, 3 chế độ ánh sáng.',                   14, 3),
  ('Ấm siêu tốc 1.8L',     320000, 'https://placehold.co/400x300?text=Am+sieu+toc',   'Ấm đun nước inox 2 lớp cách nhiệt an toàn.',               9, 3),
  ('Balo laptop 15 inch',  550000, 'https://placehold.co/400x300?text=Balo+laptop',   'Balo chống sốc, vải trượt nước, nhiều ngăn.',              8, 4),
  ('Mũ lưỡi trai',          99000, 'https://placehold.co/400x300?text=Mu+luoi+trai',  'Mũ kaki thoáng khí, điều chỉnh kích cỡ dễ dàng.',         30, 4),
  ('Ví da nam',            280000, 'https://placehold.co/400x300?text=Vi+da',         'Ví da bò thật, nhiều ngăn đựng thẻ.',                      9, 4);

<?php
$token = "8060500104:AAEqQ9dqVHerq2OqWmkok9SiBZ3oID8KZLQ";
$chat_id = "-4974842630";


$name = $_POST['user_name'] ?? 'Не указано';
$phone = $_POST['user_contact'] ?? 'Не указано';

$message = "Заявка с сайта target-design.uz\n\n👤 Имя: $name\n📞 Телефон: $phone";

$url = "https://api.telegram.org/bot$token/sendMessage";
$params = [
    'chat_id' => $chat_id,
    'text' => $message
];

// Используем cURL
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($params));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($http_code == 200) {
    echo "OK";
} else {
    http_response_code(500);
    echo "Ошибка отправки";
}

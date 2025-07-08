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

$options = [
    'http' => [
        'method'  => 'POST',
        'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
        'content' => http_build_query($params)
    ]
];

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);


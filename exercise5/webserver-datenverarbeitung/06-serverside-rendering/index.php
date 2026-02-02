<?php
// URL der JSON-Daten
$json_url = 'https://jsonplaceholder.typicode.com/photos';

// Initialisierung einer cURL-Sitzung
$ch = curl_init();

// cURL-Optionen setzen:
// - CURLOPT_URL: Die URL, von der die Daten abgerufen werden sollen
// - CURLOPT_RETURNTRANSFER: Gibt an, dass der Transfer als String zurückgegeben werden soll, anstatt direkt ausgegeben zu werden
curl_setopt($ch, CURLOPT_URL, $json_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

// Ausführen der cURL-Sitzung und Speichern der Antwort in $response
$response = curl_exec($ch);

// Beenden der cURL-Sitzung, um Ressourcen freizugeben
curl_close($ch);

// Umwandeln der JSON-Antwort in ein PHP-Array
$photos = json_decode($response, true);

// Überprüfen, ob die Daten erfolgreich abgerufen und als Array dekodiert wurden
if (is_array($photos)) {
// HTML-Titel für die Fotogalerie ausgeben
echo "<h1>Foto Galerie</h1>";

    // Schleife durch jedes Foto im Array
    foreach ($photos as $photo) {
        // HTML für jedes Foto generieren und ausgeben
        // htmlspecialchars() wird verwendet, um potenzielle XSS-Schwachstellen zu vermeiden, indem spezielle Zeichen maskiert werden
        echo '<div>';
        echo '<img src="' . htmlspecialchars($photo['thumbnailUrl']) . '" alt="' . htmlspecialchars($photo['title']) . '">';
        echo '<p>' . htmlspecialchars($photo['title']) . '</p>';
        echo '</div>';
    }
} else {
// Fehlermeldung ausgeben, wenn die Daten nicht erfolgreich geladen wurden
echo 'Die Fotos konnten nicht geladen werden.';
}

?>

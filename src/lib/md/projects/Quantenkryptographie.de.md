In folgender Arbeit soll sich mit der praktischen Umsetzung und Bewertung
informationstheoretisch sicherer Kommunikation in ressourcenbeschränkten
eingebetteten Systemen unter Verwendung quantenoptischer Entropiequellen
befasst werden.

Eine Problematik besteht darin, dass in vielen Verbrauchergeräten die
sichere Kommunikation aufgrund vieler mangelhafter Vorkehrungen
eingeschränkt ist, da die Schlüssel zur Chiffrierung von Daten einen
erheblichen Bedarf an Entropie aufweisen, doch meist erweisen sich die
Zufallsgeneratoren eingebetteter Systeme als Blackbox.

Um dies näher zu ergründen, wurde ein analoger Sensorkopf, bestehend aus
einem LED-Röhrchen mit Polarisationsfolie am Ausgang. Das Licht scheint
auf einen Polarisationsstrahlteiler, welcher es auf eine von zwei
Photodioden ablenkt. Dabei ergab sich beim Nachweis eine lineare Varianz
im Photostrom (31,2 Stufen²/µA) sowie einem Quantum-to-Classical Noise
Ratio von 3,8 bis 5,0 dB.

Zur Verschlüsselung wurden 1 MiB Schlüssel erzeugt und mit einer Rate
von rund 25 kbit/s in der Demo-Kette erzeugt; dabei gelang es, die
Nachrichten mithilfe des One-Time-Pads zu verschlüsseln und durch die
Wegman-Carter-Marke zu authentifizieren.

Dabei ergab sich, *quod erat demonstrandum*, dass der Schlüsselvorrat
den begrenzenden Faktor darstellte und nicht die Quelle.
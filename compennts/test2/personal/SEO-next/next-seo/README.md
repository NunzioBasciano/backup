## create favicon

https://realfavicongenerator.net/

Questo tool permette da una png di generare la favicon che verrà usata nella tab, app store, facebook,...

## create image for socialmedia

Si raccomandano le seguenti dimensioni. 1200 x 630
E' possibile cambiare dinamicamente questa immagine

## test image opengraph

per poter testare l'immagine opengraph che verrà utilizzata nei socialmedia e possibile simulare il tuttto con

https://docs.srv.us/

runnare il comando da terminale
ssh srv.us -R 1:localhost:3000
questo genererà una temporanea versione deployata di localhost
copia il link generato:
https://pdksp346usgxwfkxbgl6zqbvdm.srv.us/

https://www.opengraph.xyz/
incollare qui il link generato in precedenza

## font

In layout importare il font da "next/font/google" ed usarlo in questa maniera:

const openSans = Open_Sans({
subsets: ["latin"],
});

``

<html lang="en">
      <body className={`${openSans.className}antialiased`}>{children}</body> 
</html>

``

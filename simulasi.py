import turtle
import random

# Setup layar
layar = turtle.Screen()
layar.title("Bola Bouncing - Belajar Python!")
layar.bgcolor("black")
layar.setup(width=600, height=500)
layar.tracer(0)  # Animasi lebih smooth

# Buat bola
bola = turtle.Turtle()
bola.shape("circle")
bola.color("cyan")
bola.penup()  # Bola tidak meninggalkan jejak

# Kecepatan awal bola (ini namanya VARIABEL!)
dx = random.choice([-3, 3])  # Arah horizontal
dy = random.choice([-3, 3])  # Arah vertikal

# Loop animasi - ini yang bikin bola BERGERAK terus!
while True:
    layar.update()

    # Gerakkan bola
    x = bola.xcor() + dx
    y = bola.ycor() + dy
    bola.goto(x, y)

    # Kalau bola kena dinding kanan/kiri → balik arah!
    if x > 280 or x < -280:
        dx *= -1
        bola.color(random.choice(["red", "yellow", "green", "pink"]))

    # Kalau bola kena dinding atas/bawah → balik arah!
    if y > 230 or y < -230:
        dy *= -1
        bola.color(random.choice(["red", "yellow", "green", "pink"]))

turtle.done()
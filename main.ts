OLED.init(128, 64)
OLED.writeString("Odwróć robota i nie dotykaj ruchomych elementow")
while (!(input.isGesture(Gesture.ScreenDown))) {
    basic.pause(100)
}
OLED.drawFilledCircle(32, 32, 10)
OLED.drawFilledCircle(96, 32, 10)
basic.forever(function () {
    if (sonar.ping(
    DigitalPin.P4,
    DigitalPin.P5,
    PingUnit.Centimeters
    ) > 10) {
        OLED.clear()
        OLED.drawCircle(32, 32, 10)
        OLED.drawCircle(96, 32, 10)
        OLED.writeString("Odsuń się")
        while (sonar.ping(
        DigitalPin.P4,
        DigitalPin.P5,
        PingUnit.Centimeters
        ) > 10) {
            basic.pause(100)
        }
        OLED.init(128, 64)
        OLED.drawFilledCircle(32, 32, 10)
        OLED.drawFilledCircle(96, 32, 10)
    }
})

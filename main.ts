input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    if (volumn == 0) {
        volumn = 7
        basic.showIcon(IconNames.EighthNote)
        basic.showNumber(volumn)
    } else {
        volumn = 0
        basic.showLeds(`
            # . # # .
            . # # . #
            . . # . .
            # # # # .
            # # # . #
            `)
    }
    music.setVolume(volumn * 16)
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Eighth)), music.PlaybackMode.InBackground)
    clear(100)
})
function cat () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.slide), music.PlaybackMode.InBackground)
    basic.showLeds(`
        . # . # .
        . . . . .
        . . # . .
        # . # . #
        . # . # .
        `)
}
function showscroll () {
    basic.showLeds(`
        . . # . .
        . # # # .
        . . # . .
        . # # # .
        . . # . .
        `)
}
function dir (num: number, num2: number) {
    DirX = num
    DirY = num2
}
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
    clear(showtime)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
    clear(showtime)
})
input.onButtonPressed(Button.A, function () {
    if (speed < max) {
        speed += 1
    } else {
        speed = min
    }
    speedmem = speed
    showspeed()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (volumn < max) {
        volumn += 1
    } else {
        volumn = min
    }
    music.setVolume(volumn * 16)
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Eighth)), music.PlaybackMode.InBackground)
    basic.showIcon(IconNames.EighthNote)
    basic.showNumber(volumn)
    basic.clearScreen()
})
function clear (num: number) {
    basic.pause(num)
    basic.clearScreen()
}
input.onButtonPressed(Button.AB, function () {
    delay = 1
    speed = 2
    speedmem = speed
    showspeed()
    showdelay()
})
function showspeed () {
    basic.showIcon(IconNames.SmallDiamond)
    basic.showIcon(IconNames.Diamond)
    basic.showNumber(speed)
    basic.clearScreen()
}
input.onButtonPressed(Button.B, function () {
    if (delay < max) {
        delay += 1
    } else {
        delay = min
    }
    showdelay()
})
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    RX = serial.readUntil(serial.delimiters(Delimiters.NewLine))
    com = RX.charAt(RX.length - 1)
    actTime = input.runningTime()
    active = true
    if (com == "l") {
        mouse.click()
        basic.showString("L")
        clear(100)
    } else if (com == "r") {
        mouse.rightClick()
        basic.showString("R")
        clear(100)
    } else if (com == "S") {
        dir(0, 0)
        scroll = 0
        basic.clearScreen()
    } else if (com == "T") {
        mouse.click()
        basic.pause(100)
        mouse.click()
        basic.showString("D")
        clear(100)
    } else if (com == "W") {
        speed = speedmem / 2
        basic.showLeds(`
            . . . . .
            . # # . .
            # # # # .
            . # # # #
            . # . # .
            `)
    } else if (com == "F") {
        speed = speedmem * 2
        basic.showLeds(`
            . . # . .
            . # . . .
            # . # . .
            . # # # .
            # . . . #
            `)
    } else if (com == "N") {
        speed = speedmem
        basic.showLeds(`
            . . # . .
            . . # # .
            # # # . #
            . . # . .
            . # . # .
            `)
    } else if (com == "O") {
        scroll = lastScroll * -1
        lastScroll = scroll
        showscroll()
    } else if (com == "H") {
        drag = true
        basic.showString("H")
    } else if (com == "e") {
        drag = false
        basic.clearScreen()
    } else if (com == "L") {
        dir(-1, 0)
        basic.showArrow(ArrowNames.West)
    } else if (com == "R") {
        dir(1, 0)
        basic.showArrow(ArrowNames.East)
    } else if (com == "U") {
        dir(0, -1)
        basic.showArrow(ArrowNames.North)
    } else if (com == "D") {
        dir(0, 1)
        basic.showArrow(ArrowNames.South)
    } else if (com == "1") {
        dir(1, -1)
        basic.showLeds(`
            . # # # #
            . . . # #
            . . # . #
            . # . . #
            # . . . .
            `)
    } else if (com == "2") {
        dir(-1, -1)
        basic.showLeds(`
            # # # # .
            # # . . .
            # . # . .
            # . . # .
            . . . . #
            `)
    } else if (com == "3") {
        dir(-1, 1)
        basic.showLeds(`
            . . . . #
            # . . # .
            # . # . .
            # # . . .
            # # # # .
            `)
    } else if (com == "4") {
        dir(1, 1)
        basic.showLeds(`
            # . . . .
            . # . . #
            . . # . #
            . . . # #
            . # # # #
            `)
    } else if (com == "a") {
        cat()
    } else if (com == "V") {
        mouse.click()
    } else if (com == "5") {
        dir(0, 0)
        for (let index = 0; index < 10; index++) {
            mouse.movexy(127, -127)
        }
        basic.showLeds(`
            . . # # #
            . . . . #
            . . . . #
            . . . . .
            . . . . .
            `)
    } else if (com == "6") {
        dir(0, 0)
        for (let index = 0; index < 10; index++) {
            mouse.movexy(-127, -127)
        }
        basic.showLeds(`
            # # # . .
            # . . . .
            # . . . .
            . . . . .
            . . . . .
            `)
    } else if (com == "7") {
        dir(0, 0)
        for (let index = 0; index < 10; index++) {
            mouse.movexy(-127, 127)
        }
        basic.showLeds(`
            . . . . .
            . . . . .
            # . . . .
            # . . . .
            # # # . .
            `)
    } else if (com == "8") {
        dir(0, 0)
        for (let index = 0; index < 10; index++) {
            mouse.movexy(127, 127)
        }
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . #
            . . . . #
            . . # # #
            `)
    } else if (com == "0") {
        dir(0, 0)
        for (let index = 0; index < 10; index++) {
            mouse.movexy(127, 127)
            basic.pause(100)
        }
        mouse.movexy(-127, -127)
        basic.pause(200)
        mouse.movexy(-127, 0)
        basic.showLeds(`
            . . . . .
            . . # . .
            . # . # .
            . . # . .
            . . . . .
            `)
    }
})
function showdelay () {
    basic.showNumber(delay)
    basic.pause(delay * 100)
    basic.clearScreen()
}
let MoveY = 0
let MoveX = 0
let actTime = 0
let com = ""
let RX = ""
let DirY = 0
let DirX = 0
let active = false
let drag = false
let showtime = 0
let volumn = 0
let speedmem = 0
let speed = 0
let lastScroll = 0
let delay = 0
let scroll = 0
let min = 0
let max = 0
serial.redirect(
SerialPin.P1,
SerialPin.P2,
BaudRate.BaudRate115200
)
mouse.startMouseService()
max = 9
min = 1
scroll = 0
delay = 1
lastScroll = 1
speed = 2
speedmem = speed
volumn = 7
music.setVolume(volumn * 16)
showtime = 5000
let rest = 60000
drag = false
active = false
cat()
clear(showtime)
basic.forever(function () {
    MoveX = speed * DirX
    MoveY = speed * DirY
    if (drag) {
        mouse.send(
        MoveX,
        MoveY,
        true,
        false,
        false,
        0,
        true
        )
    } else if (scroll != 0) {
        mouse.scroll(scroll)
        basic.pause(delay * 100)
    } else {
        mouse.movexy(MoveX, MoveY)
    }
    if (input.runningTime() - actTime > rest && active) {
        active = false
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
        for (let index = 0; index < 2; index++) {
            basic.showString("z")
            basic.showString("Z")
        }
        clear(showtime)
    }
})

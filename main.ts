let evacuweight: Image = null
let on_fire = 0
input.onButtonPressed(Button.A, function () {
    let show_arrow_at_west = 0
    let detect_fire = 0
    if (detect_fire == show_arrow_at_west) {
        music.play(music.stringPlayable("C5 - C5 - C5 - C5 - ", 188), music.PlaybackMode.LoopingInBackground)
        evacuweight = images.arrowImage(ArrowNames.North)
    } else if (false) {
        let cancel_sound_if_false = 0
        on_fire += cancel_sound_if_false
    }
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    music.stopAllSounds()
})

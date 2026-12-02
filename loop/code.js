// // step 1: get the canvas element
// let painter = document.getElementById("c").getContext("2d")
// painter.fillStyle = "#FF0000"
// //no loop
// //painter.fillRect(10, 10, 20, 20)
// //painter.fillRect(40, 10, 20, 20)
// //painter.fillRect(70, 10, 20, 20)
// //painter.fillRect(100, 10, 20, 20)
// //painter.fillRect(130, 10, 20, 20)


let painter = document.getElementById("c").getContext("2d")

let pattern_id = 1

setInterval(draw, 2000)

draw()

function draw() {

    painter.fillStyle = "#000000"
    painter.fillRect(0, 0, 400, 400)

    painter.fillStyle = "#FF0000"

    if (pattern_id === 7) {
        pattern_id = 1
    }

    if (pattern_id === 1) {
        draw_a_row()
    }
    else if (pattern_id === 2) {
        draw_a_column()
    }
    else if (pattern_id === 3) {
        draw_diagonal_down()
    }
    else if (pattern_id === 4) {
        draw_diagonal_up()
    }
    else if (pattern_id === 5) {
        draw_x()
    }
    else if (pattern_id === 6) {
        draw_matrix()
    }

    ++pattern_id
}

function draw_a_row() {
    for (let i = 0; i < 12; ++i) {
        painter.fillRect(10 + i * 30, 10, 20, 20)
    }
}

function draw_a_column() {
    let i = 0

    while (i < 12) {
        painter.fillRect(10, 10 + i * 30, 20, 20)
        ++i
    }
}

function draw_diagonal_down() {
    for (let i = 0; i < 12; ++i) {
        painter.fillRect(10 + i * 30, 10 + i * 30, 20, 20)
    }
}

function draw_diagonal_up() {
    for (let i = 0; i < 12; ++i) {
        painter.fillRect(10 + i * 30, 340 - i * 30, 20, 20)
    }
}

function draw_x() {
    for (let i = 0; i < 12; ++i) {
        painter.fillRect(10 + i * 30, 10 + i * 30, 20, 20)
        painter.fillRect(10 + i * 30, 340 - i * 30, 20, 20)
    }
}

function draw_matrix() {
    let N = 12

    for (let i = 0; i < N; ++i) {
        for (let j = 0; j < N; ++j) {
            painter.fillRect(10 + j * 30, 10 + i * 30, 20, 20)
        }
    }
}
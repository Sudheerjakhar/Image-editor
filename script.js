const filterContainer = document.querySelector(".filters")
const presetsContainer = document.querySelector(".presets")

let imageCanvas = document.querySelector("#image-canvas")
let canvasCTX = imageCanvas.getContext("2d")
let imageInput = document.querySelector("#image-input")
let file = null
let image = null
let resetBtn = document.querySelector("#reset-btn")
let downloadBtn = document.querySelector("#download-btn")

let filters = {
    Brightness: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    Saturation: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    Contrast: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    HueRotation: {
        min: 0,
        value: 0,
        max: 360,
        unit: "deg"
    },
    Blur: {
        min: 0,
        value: 0,
        max: 20,
        unit: "px"
    },
    Greyscale: {
        min: 0,
        value: 0,
        max: 100,
        unit: "%"
    },
    Sepia: {
        min: 0,
        value: 0,
        max: 100,
        unit: "%"
    },
    Invert: {
        min: 0,
        value: 0,
        max: 100,
        unit: "%"
    },
    Opacity: {
        min: 0,
        value: 100,
        max: 100,
        unit: "%"
    },
}

function createFilterElement(name, value, min, max, unit = "%") {
    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.value = value
    input.min = min
    input.max = max
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(input)
    div.appendChild(p)


    input.addEventListener("input", function (event) {
        filters[name].value = input.value
        applyfilter()
    })

    return div;
}

function createFilters(){
Object.keys(filters).forEach((key) => {
    const filterElement = createFilterElement(key, filters[key].value, filters[key].min, filters[key].max)
    filterContainer.appendChild(filterElement)
})
}
createFilters()

imageInput.addEventListener("change", function (event) {

    file = event.target.files[0];

    const imgPlaceHolder = document.querySelector(".placeholder")
    imgPlaceHolder.style.display = "none"

    let img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {

        image = img
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCTX.drawImage(img, 0, 0)
    }

    imageCanvas.style.display = "initial"

})

function applyfilter() {
    canvasCTX.clearRect(0, 0, imageCanvas.width, imageCanvas.height)

    canvasCTX.filter = `
        brightness(${filters.Brightness.value}${filters.Brightness.unit})
        saturate(${filters.Saturation.value}${filters.Saturation.unit})
        contrast(${filters.Contrast.value}${filters.Contrast.unit})
        hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
        blur(${filters.Blur.value}${filters.Blur.unit})
        grayscale(${filters.Greyscale.value}${filters.Greyscale.unit})
        sepia(${filters.Sepia.value}${filters.Sepia.unit})
        invert(${filters.Invert.value}${filters.Invert.unit})
        opacity(${filters.Opacity.value}${filters.Opacity.unit})
        `.trim()
    canvasCTX.drawImage(image, 0 ,0)
}

resetBtn.addEventListener("click", function(){
filters = {
    Brightness: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    Saturation: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    Contrast: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    Exposure: {
        min: 0,
        value: 100,
        max: 200,
        unit: "%"
    },
    HueRotation: {
        min: 0,
        value: 0,
        max: 360,
        unit: "deg"
    },
    Blur: {
        min: 0,
        value: 0,
        max: 20,
        unit: "px"
    },
    Greyscale: {
        min: 0,
        value: 0,
        max: 100,
        unit: "%"
    },
    Sepia: {
        min: 0,
        value: 0,
        max: 100,
        unit: "%"
    },
    Invert: {
        min: 0,
        value: 0,
        max: 100,
        unit: "%"
    },
    Opacity: {
        min: 0,
        value: 100,
        max: 100,
        unit: "%"
    },
}
applyfilter()
filterContainer.innerHTML = ''
createFilters()

})

downloadBtn.addEventListener("click", ()=>{
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})

const presets = {
    Drama: {
        Brightness: 85,
        Saturation: 140,
        Contrast: 150,
        Exposure: 90,
        HueRotation: 0,
        Blur: 0,
        Greyscale: 0,
        Sepia: 0,
        Invert: 0,
        Opacity: 100
    },
    Vintage: {
        Brightness: 110,
        Saturation: 70,
        Contrast: 80,
        Exposure: 120,
        HueRotation: 15,
        Blur: 0,
        Greyscale: 0,
        Sepia: 40,
        Invert: 0,
        Opacity: 100
    },
    OldSchool: {
        Brightness: 100,
        Saturation: 50,
        Contrast: 120,
        Exposure: 100,
        HueRotation: 30,
        Blur: 0,
        Greyscale: 30,
        Sepia: 60,
        Invert: 0,
        Opacity: 90
    },
    Noir: {
        Brightness: 80,
        Saturation: 0,
        Contrast: 180,
        Exposure: 110,
        HueRotation: 0,
        Blur: 0,
        Greyscale: 100,
        Sepia: 0,
        Invert: 0,
        Opacity: 100
    },
    Cyberpunk: {
        Brightness: 120,
        Saturation: 180,
        Contrast: 160,
        Exposure: 130,
        HueRotation: 280,
        Blur: 0,
        Greyscale: 0,
        Sepia: 0,
        Invert: 0,
        Opacity: 100
    },
    Fade: {
        Brightness: 130,
        Saturation: 60,
        Contrast: 70,
        Exposure: 140,
        HueRotation: 0,
        Blur: 0,
        Greyscale: 0,
        Sepia: 20,
        Invert: 0,
        Opacity: 85
    },
    Dreamy: {
        Brightness: 140,
        Saturation: 120,
        Contrast: 60,
        Exposure: 150,
        HueRotation: 10,
        Blur: 2,
        Greyscale: 0,
        Sepia: 10,
        Invert: 0,
        Opacity: 100
    },
    Sunset: {
        Brightness: 110,
        Saturation: 150,
        Contrast: 130,
        Exposure: 120,
        HueRotation: 45,
        Blur: 0,
        Greyscale: 0,
        Sepia: 30,
        Invert: 0,
        Opacity: 100
    },
    Cool: {
        Brightness: 105,
        Saturation: 110,
        Contrast: 140,
        Exposure: 100,
        HueRotation: 200,
        Blur: 0,
        Greyscale: 0,
        Sepia: 0,
        Invert: 0,
        Opacity: 100
    },
    Normal: {
        Brightness: 100,
        Saturation: 100,
        Contrast: 100,
        Exposure: 100,
        HueRotation: 0,
        Blur: 0,
        Greyscale: 0,
        Sepia: 0,
        Invert: 0,
        Opacity: 100
    }
}

Object.keys(presets).forEach((presetName)=>{
    const presetButton = document.createElement("button")
    presetButton.classList.add("btn")
    presetButton.innerHTML = presetName;
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener("click", function(){

        let preset = presets[presetName]

        Object.keys(preset).forEach((filterName)=>{
            if (filters[filterName]) {
                filters[filterName].value = preset[filterName]
            }
        })
        applyfilter()
        filterContainer.innerHTML = ''
        createFilters()
    })
})


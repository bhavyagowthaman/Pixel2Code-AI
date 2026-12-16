
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image, ImageStat
import io

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "UI2CODE Backend is Running!"
    })


@app.route("/upload", methods=["POST"])
def upload_image():

    if "image" not in request.files:
        return jsonify({
            "error": "No image uploaded"
        }), 400

    file = request.files["image"]

    try:
        image = Image.open(file.stream).convert("RGB")

        width, height = image.size

        # Detect image format
        image_format = file.filename.split(".")[-1].upper()

        # Analyse brightness
        stats = ImageStat.Stat(image)
        brightness = round(sum(stats.mean) / 3, 2)

        # Detect dominant colours
        small_image = image.resize((100, 100))
        quantized = small_image.quantize(colors=5)

        palette = quantized.getpalette()
        color_counts = quantized.getcolors()

        dominant_colors = []

        for count, index in sorted(
            color_counts, reverse=True
        )[:5]:

            position = index * 3

            rgb = palette[position:position + 3]

            hex_color = "#{:02X}{:02X}{:02X}".format(
                *rgb
            )

            dominant_colors.append({
                "color": hex_color,
                "percentage": round(
                    count / 10000 * 100, 2
                )
            })

        # Approximate layout detection
        if width > height:
            layout = "Landscape UI Design"
        elif height > width:
            layout = "Portrait UI Design"
        else:
            layout = "Square UI Design"

        # Brightness classification
        if brightness < 100:
            theme = "Dark Theme"
        elif brightness > 180:
            theme = "Light Theme"
        else:
            theme = "Mixed Theme"

        return jsonify({
            "message": "Image uploaded and analysed successfully!",
            "filename": file.filename,
            "analysis": {
                "width": width,
                "height": height,
                "format": image_format,
                "layout": layout,
                "theme": theme,
                "brightness": brightness,
                "dominant_colors": dominant_colors
            }
        })

    except Exception as error:
        return jsonify({
            "error": "Image analysis failed",
            "details": str(error)
        }), 400


if __name__ == "__main__":
    app.run(debug=True, port=5000)

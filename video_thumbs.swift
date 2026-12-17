import Foundation
import AVFoundation
import AppKit

let source = URL(fileURLWithPath: CommandLine.arguments[1])
let target = URL(fileURLWithPath: CommandLine.arguments[2])
let files = try FileManager.default.contentsOfDirectory(at: source, includingPropertiesForKeys: nil)
for file in files where ["mp4", "webm"].contains(file.pathExtension.lowercased()) {
    let asset = AVURLAsset(url: file)
    let gen = AVAssetImageGenerator(asset: asset)
    gen.appliesPreferredTrackTransform = true
    gen.maximumSize = CGSize(width: 480, height: 320)
    do {
        let image = try gen.copyCGImage(at: CMTime(seconds: 0.5, preferredTimescale: 600), actualTime: nil)
        let bitmap = NSBitmapImageRep(cgImage: image)
        if let data = bitmap.representation(using: .png, properties: [:]) {
            try data.write(to: target.appendingPathComponent(file.lastPathComponent + ".png"))
        }
    } catch {
        print("Thumbnail unavailable: \(file.lastPathComponent)")
    }
}

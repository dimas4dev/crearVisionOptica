"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { products, getProductBySlug } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Camera, AlertCircle, Upload, Heart } from "lucide-react"
import { ProductSelector } from "./product-selector"
import { InterestModal } from "./interest-modal"

type PermissionState = "idle" | "requesting" | "granted" | "denied" | "unsupported"

export function VirtualTryOn() {
  const searchParams = useSearchParams()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const [permissionState, setPermissionState] = useState<PermissionState>("idle")
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Overlay controls (fallback for manual adjustment)
  const [overlaySize, setOverlaySize] = useState([50])
  const [overlayHeight, setOverlayHeight] = useState([50])
  const [overlayRotation, setOverlayRotation] = useState([50])
  const [overlayOpacity, setOverlayOpacity] = useState([80])

  useEffect(() => {
    const productSlug = searchParams.get("product")
    if (productSlug) {
      const product = getProductBySlug(productSlug)
      if (product) {
        setSelectedProduct(product.id)
      }
    }
  }, [searchParams])

  // Limpiar el stream de la cámara al desmontar
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const requestCameraPermission = async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      console.error("[v0] getUserMedia no está soportado en este navegador o contexto inseguro")
      setPermissionState("unsupported")
      return
    }

    setPermissionState("requesting")
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        try {
          await videoRef.current.play()
        } catch (playError) {
          console.error("[v0] Error al reproducir el vídeo de la cámara:", playError)
        }
      }
      setPermissionState("granted")
    } catch (error) {
      console.error("[v0] Camera permission denied:", error)
      setPermissionState("denied")
    }
  }

  const capturePhoto = () => {
    if (canvasRef.current && videoRef.current) {
      const context = canvasRef.current.getContext("2d")
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        context.drawImage(videoRef.current, 0, 0)
        // Photo captured - could be downloaded or shared
        const imageData = canvasRef.current.toDataURL("image/png")
        console.log("[v0] Photo captured:", imageData.substring(0, 50))
      }
    }
  }

  const product = products.find((p) => p.id === selectedProduct)
  const overlaySrc = product?.tryOnAsset || product?.images[0] || "/placeholder.svg"

  // Asegurarnos de que el vídeo intente reproducirse cuando ya tenemos stream y permisos
  useEffect(() => {
    if (permissionState === "granted" && videoRef.current && videoRef.current.srcObject instanceof MediaStream) {
      videoRef.current
        .play()
        .then(() => {
          console.log("[v0] Video playing")
        })
        .catch((error) => {
          console.error("[v0] Error al intentar reproducir el vídeo:", error)
        })
    }
  }, [permissionState])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_350px]">
        {/* Camera/Video Section */}
        <div className="space-y-4">
          <Card className="relative aspect-video overflow-hidden bg-muted lg:aspect-auto lg:h-[600px]">
            {permissionState === "idle" && (
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Camera className="h-10 w-10 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Activar Cámara</h3>
                <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
                  Necesitamos acceso a tu cámara para que puedas probar las gafas virtualmente
                </p>
                <Button onClick={requestCameraPermission} size="lg">
                  Permitir Acceso a Cámara
                </Button>
              </div>
            )}

            {permissionState === "requesting" && (
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mb-4 mx-auto h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                  <p className="text-sm text-muted-foreground">Solicitando acceso a la cámara...</p>
                </div>
              </div>
            )}

            {permissionState === "unsupported" && (
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                  <AlertCircle className="h-10 w-10 text-destructive" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Cámara no disponible</h3>
                <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
                  Tu navegador no permite el acceso a la cámara o la página no se está cargando en un contexto seguro
                  (https). Puedes probar desde otro navegador o dispositivo, o usar la opción de subir una foto.
                </p>
                <Button variant="outline" size="lg">
                  <Upload className="mr-2 h-4 w-4" />
                  Subir Foto
                </Button>
              </div>
            )}

            {permissionState === "denied" && (
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                  <AlertCircle className="h-10 w-10 text-destructive" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Acceso Denegado</h3>
                <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
                  No pudimos acceder a tu cámara. Por favor, verifica los permisos de tu navegador.
                </p>
                <div className="flex gap-3">
                  <Button onClick={requestCameraPermission} size="lg">
                    Intentar Nuevamente
                  </Button>
                  <Button variant="outline" size="lg">
                    <Upload className="mr-2 h-4 w-4" />
                    Subir Foto
                  </Button>
                </div>
              </div>
            )}

            {permissionState === "granted" && (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                  onLoadedMetadata={() => console.log("[v0] Video stream loaded")}
                />

                {/* Overlay Canvas - reservado para futuras integraciones de face-tracking */}
                <canvas
                  ref={canvasRef}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  style={{
                    opacity: overlayOpacity[0] / 100,
                  }}
                />

                {product && overlaySrc && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div
                      className="relative"
                      style={{
                        width: `${overlaySize[0] + 50}px`,
                        transform: `translateY(${(overlayHeight[0] - 50) * 2}px) rotate(${
                          (overlayRotation[0] - 50) / 10
                        }deg)`,
                        opacity: overlayOpacity[0] / 100,
                      }}
                    >
                      <Image
                        src={overlaySrc}
                        alt={product.name}
                        width={400}
                        height={150}
                        className="h-auto w-full select-none"
                        priority
                        draggable={false}
                      />
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>

          {/* Camera Controls */}
          {permissionState === "granted" && (
            <div className="flex gap-3">
              <Button onClick={capturePhoto} size="lg" className="flex-1">
                <Camera className="mr-2 h-4 w-4" />
                Tomar Foto
              </Button>
              <Button
                onClick={() => product && setIsModalOpen(true)}
                disabled={!product}
                size="lg"
                variant="outline"
                className="flex-1"
              >
                <Heart className="mr-2 h-4 w-4" />
                Me Interesa Este Modelo
              </Button>
            </div>
          )}

          {/* Manual Adjustment Controls (Fallback) */}
          {permissionState === "granted" && product && (
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Ajustes Manuales</h3>
              <div className="space-y-4">
                <div>
                  <Label className="mb-2 block text-sm">Tamaño</Label>
                  <Slider value={overlaySize} onValueChange={setOverlaySize} max={100} step={1} />
                </div>
                <div>
                  <Label className="mb-2 block text-sm">Altura</Label>
                  <Slider value={overlayHeight} onValueChange={setOverlayHeight} max={100} step={1} />
                </div>
                <div>
                  <Label className="mb-2 block text-sm">Rotación</Label>
                  <Slider value={overlayRotation} onValueChange={setOverlayRotation} max={100} step={1} />
                </div>
                <div>
                  <Label className="mb-2 block text-sm">Opacidad</Label>
                  <Slider value={overlayOpacity} onValueChange={setOverlayOpacity} max={100} step={1} />
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Product Selection Panel */}
        <div className="space-y-4">
          <ProductSelector products={products} selectedProduct={selectedProduct} onSelectProduct={setSelectedProduct} />

          {product && (
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Colores Disponibles</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.colors.map((color, index) => (
                  <Button
                    key={color}
                    variant={selectedColor === index ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedColor(index)}
                    className="justify-start"
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Interest Modal */}
      {product && <InterestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} product={product} />}
    </div>
  )
}

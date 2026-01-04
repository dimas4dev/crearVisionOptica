"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

interface WhatsAppButtonProps {
  message?: string
  phoneNumber?: string
  className?: string
}

export function WhatsAppButton({
  message = "Hola, me interesa conocer más sobre sus productos",
  phoneNumber = "1234567890",
  className,
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message)
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(url, "_blank")
  }

  return (
    <Button onClick={handleClick} variant="outline" className={className}>
      <MessageCircle className="mr-2 h-4 w-4" />
      Escribir por WhatsApp
    </Button>
  )
}

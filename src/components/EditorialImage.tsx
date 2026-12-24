import { useState, type ImgHTMLAttributes } from 'react'

type EditorialImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
}

/**
 * Resilient image element that automatically retries transient dev-proxy burst errors
 * while preserving native browser caching once loaded.
 */
export function EditorialImage({ src, onError, ...rest }: EditorialImageProps) {
  const [attempt, setAttempt] = useState(0)

  const resolvedSrc = attempt === 0 ? src : `${src}${src.includes('?') ? '&' : '?'}r=${attempt}`

  return (
    <img
      {...rest}
      src={resolvedSrc}
      onError={(event) => {
        if (attempt < 3) {
          const delayMs = 350 * (attempt + 1)
          window.setTimeout(() => {
            setAttempt((prev) => prev + 1)
          }, delayMs)
        }
        onError?.(event)
      }}
    />
  )
}

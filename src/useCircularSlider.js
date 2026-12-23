import { useState } from 'react'

function useCircularSlider(itemCount, cloneCount = 0, initialIndex = 0) {
  const [index, setIndex] = useState(cloneCount + initialIndex)
  const [isSliding, setIsSliding] = useState(false)

  function move(direction) {
    if (isSliding) return
    setIsSliding(true)
    setIndex((current) => (
      cloneCount
        ? current + direction
        : (current + direction + itemCount) % itemCount
    ))
  }

  function handleTransitionEnd(event) {
    if (event.target !== event.currentTarget) return

    if (cloneCount && index < cloneCount) {
      setIndex(index + itemCount)
    } else if (cloneCount && index >= cloneCount + itemCount) {
      setIndex(index - itemCount)
    }

    setIsSliding(false)
  }

  return { index, isSliding, move, handleTransitionEnd }
}

export default useCircularSlider

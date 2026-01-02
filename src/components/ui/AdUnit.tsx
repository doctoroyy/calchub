interface AdUnitProps {
  slot: 'sidebar' | 'banner' | 'in-content'
  className?: string
}

const slotStyles = {
  sidebar: 'w-[300px] h-[250px]',
  banner: 'w-full h-[90px] md:h-[100px]',
  'in-content': 'w-full h-[280px]',
}

export default function AdUnit({ slot, className = '' }: AdUnitProps) {
  return (
    <div className={`ad-container bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center ${slotStyles[slot]} ${className}`}>
      {/*
        Replace this placeholder with actual AdSense code:
        <ins className="adsbygoogle"
             style={{display: 'block'}}
             data-ad-client="ca-pub-XXXXX"
             data-ad-slot="XXXXX"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      */}
      <span className="text-gray-400 text-sm">Advertisement</span>
    </div>
  )
}

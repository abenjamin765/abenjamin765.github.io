import { ChevronDown } from 'lucide-react'
import './shared.css'

export function Group({ children }: { children: string }) {
  return <div className="rt-group"><ChevronDown size={14} strokeWidth={2} />{children}</div>
}

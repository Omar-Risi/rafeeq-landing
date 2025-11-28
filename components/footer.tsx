import { Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-primary-foreground py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
                <span className="text-sm font-bold">R</span>
              </div>
              <span className="font-bold text-lg">Rafeeq</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Making freelance CRM simple and accessible for everyone in Oman.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li>
                <a href="#features" className="hover:text-primary-foreground transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-primary-foreground transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Updates
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          {/* <div> */}
          {/*   <h4 className="font-bold mb-4">Legal</h4> */}
          {/*   <ul className="space-y-3 text-sm text-primary-foreground/70"> */}
          {/*     <li> */}
          {/*       <a href="#" className="hover:text-primary-foreground transition"> */}
          {/*         Privacy Policy */}
          {/*       </a> */}
          {/*     </li> */}
          {/*     <li> */}
          {/*       <a href="#" className="hover:text-primary-foreground transition"> */}
          {/*         Terms of Service */}
          {/*       </a> */}
          {/*     </li> */}
          {/*     <li> */}
          {/*       <a href="#" className="hover:text-primary-foreground transition"> */}
          {/*         Support */}
          {/*       </a> */}
          {/*     </li> */}
          {/*   </ul> */}
          {/* </div> */}

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:orisi4business@gmail.com" className="hover:text-primary-foreground transition">
                  orisi4business@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Muscat, Oman</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/70">
          <p>&copy; 2025 Rafeeq. All rights reserved.</p>
          <p> Built by <a href="reesi.dev" className="underline text-primary"> Omar Al Reesi </a> </p>
          <p>Made for freelancers, by those who understand the hustle.</p>
        </div>
      </div>
    </footer>
  )
}

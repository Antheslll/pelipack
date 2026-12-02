import { Icon } from "@/components/icon.component";
import { faqSidebar } from "../_data/faq-page.data";

const ContactCard = ({portrait})=>{
  const { contactCard } = faqSidebar;

    return(
        <div className={` ${portrait? "block lg:hidden":"hidden lg:block"} mt-9 min-h-[190px] rounded-[18px] bg-navy bg-linear-to-bl from-[#175a86] to-navy to-65% px-[26px] py-7 text-white`}>
        <p className="text-[17px] font-bold leading-[23px]">
          {contactCard.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-2 text-[13px] text-white/70">{contactCard.description}</p>
        <a
          href={contactCard.phoneHref}
          className="mt-[22px] inline-flex items-center gap-2.5 text-[15px] font-bold"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-brand">
            <Icon name="phone" className="size-4" />
          </span>
          {contactCard.phoneLabel}
        </a>
      </div>
    )
}

export default ContactCard
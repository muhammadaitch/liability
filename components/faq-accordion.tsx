"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FaqAccordion() {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>How do I know if I qualify?</AccordionTrigger>
        <AccordionContent>
          Submit your case for a free review. If we accept liability, you're covered! Our team will evaluate your case
          details and let you know if you qualify for compensation.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger>What does 'Liability Accepted' mean?</AccordionTrigger>
        <AccordionContent>
          It means we take responsibility for handling your claim so you don't have to fight alone. We'll manage all
          aspects of your case, from paperwork to negotiations, while you focus on recovery.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger>How much does it cost?</AccordionTrigger>
        <AccordionContent>
          You pay nothing unless we win your case. We work on a contingency fee basis, which means our fee is a
          percentage of your settlement or verdict amount. There are no upfront costs or hourly fees.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-4">
        <AccordionTrigger>How long will my case take?</AccordionTrigger>
        <AccordionContent>
          Every case is unique, but we strive to resolve claims as quickly as possible while still securing maximum
          compensation. Some cases settle in months, while more complex cases may take longer. We'll keep you informed
          throughout the process.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-5">
        <AccordionTrigger>What types of compensation can I receive?</AccordionTrigger>
        <AccordionContent>
          Depending on your case, you may be eligible for compensation for medical expenses, lost wages, pain and
          suffering, property damage, and more. Our team will work to maximize all forms of compensation available to
          you.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}


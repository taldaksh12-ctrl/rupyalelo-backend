import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import ContentAccordion from "./ContentAccordion"


export default function AccordionCard({items, heading=''}) {
  return (
    <Card className="w-screen  max-w-sm bg-black rounded-none">
      <CardHeader className={'text-white'}>
        <CardTitle>{heading}</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" collapsible="true" defaultValue="plans">
          {items.map((item,key) => (
            <AccordionItem  key={key} value={item.value}>
              <AccordionTrigger className={'text-[#FFFFFF99] hover:no-underline cursor-pointer'}>{item.value}</AccordionTrigger>
              <AccordionContent>{
            item.content.map((faq, faqIdx) => (
              <ContentAccordion
                key={faqIdx} 
                index={faqIdx + 1} 
                que={faq.que} 
                ans={faq.ans} 
              />
            ))
          }</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}


// export function AccordionMultiple({items=[]}) {
//   return (
//     <Accordion
//       type="multiple"
//       className="max-w-lg"
//       defaultValue={["notifications"]}
//     >
//       {items.map((item,key) => (
//         <AccordionItem key={key} value={item.value}>
//           <AccordionTrigger>{item.trigger}</AccordionTrigger>
//           <AccordionContent>{
//             item.content.map((faq, faqIdx) => (
//               <ContentAccordion 
//                 key={faqIdx} 
//                 index={faqIdx + 1} 
//                 que={faq.que} 
//                 ans={faq.ans} 
//               />
//             ))
//           }</AccordionContent>
//         </AccordionItem>
//       ))}
//     </Accordion>
//   )
// }
import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
  accordionItems = [
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' },
    { title: 'How PoleStar Works?', content: 'it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing. it works like nothing else, just enroll your kid be tension free. Our exp teachers take care of everthing.' }
  ];

  openAccordionIndex: number | null = null;

  isOpen(index: number): boolean {
    console.log('isopen',index);
    return this.openAccordionIndex === index;
  }

  toggleAccordion(index: number): void {
    console.log(index);
    if (this.openAccordionIndex === index) {
      this.openAccordionIndex = null;
    } else {
      this.openAccordionIndex = index;
    }
  }

}

import { Component } from "@angular/core";


@Component({
  template: ''
})

//Format Numbers
export class FN {
  
  constructor() {       
  }

  static fNumber(value : any) : string{
    try
    {      
      return this.fDotCommaEs(this.fDecimals(value));
    }
    catch(Error){
      console.log ("Error format fNumber: " + Error);
    }
  }

  static fDecimals(value : any){
    try
    {      
      return Number(value).toFixed(2);
    }
    catch(Error){
      console.log ("Error format fNumber: " + Error);
    }
  }

  static fDotCommaEs(value : any) : string{
    try
    {
      return value.replace(',','').replace('.',',');      
    }
    catch(Error){
      console.log ("Error format fDotComma: " + Error);
    }
  }

  static inXML(xml :string) : string{
    try
    {   
      var regexp = />([0-9]+)\,([0-9]+)</g;
      xml = xml.replace(regexp, ">$1.$2<");
      regexp = />null</g;
      xml = xml.replace(regexp, "><");
      regexp = />NaN</g;
      xml = xml.replace(regexp, "><");      
      return xml;
    }
    catch(Error){
      console.log ("Error format inXML: " + Error);
    }
  }

  static fromXML(xml :string) : string{
    try
    {      

      //Replace currency format: dot -> comma
      var regexp = />([0-9]+)\.([0-9]+)</g;
      xml = xml.replace(regexp, ">$1,$2<");
      
      return xml;
    }
    catch(Error){
      console.log ("Error format fromXML: " + Error);
    }
  }

  static fDotCommaEn(value : any) : string{
    try
    {
      return value.replace('.','').replace(',','.');
    }
    catch(Error){
      console.log ("Error format fDotComma: " + Error);
    }
  }
  
}

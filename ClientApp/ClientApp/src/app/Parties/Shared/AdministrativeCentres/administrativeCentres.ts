import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { Client, NgxSoapService } from 'ngx-soap';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

enum CentreTypes {
  OficinaContable = 1,
  OrganoGestor = 2,
  UnidadTramitadora = 3,
  length = 3
}

enum CentreTypesCode {
  OficinaContable = "01",
  OrganoGestor = "02",
  UnidadTramitadora = "03",
  length = 3
}

@Component({
  selector: 'administrativeCentres',
  templateUrl: './administrativeCentres.component.html'
})

export class AdministrativeCentresComponent implements OnInit {      
  @Input() formGroupName: string;

  administrativeCentresFormGroup : FormGroup;
  detailed : boolean;
  centres: { centreCode: any; centreDescription: any; rolTypeCode: any; }[][];
  cSelectedOption: any; 

  private urlSoap: any = 'assets/webServices/WsComunicacionFacturaE.wsdl';
  private client: Client;
  
  constructor(private http: HttpClient, private soap: NgxSoapService, private translate: TranslateService) {
    this.detailed  = false;
    console.log('constructor AdministrativeCentresComponent');
    // Creo el soap cliente, para esto tengo que darle la ubicación del archivo WSDL       
    this.soap.createClient(this.urlSoap).then(client => {      
      this.client = client;            
      this.centres = [];
      this.cSelectedOption = [];        
      console.log('const. createCliente consultarUnidades');
      this.consultarUnidades(CentreTypes.OficinaContable - 1, CentreTypes.OficinaContable.toString(), "", "");      
      this.inicializarCentre(CentreTypes.OrganoGestor -1);
      this.inicializarCentre(CentreTypes.UnidadTramitadora -1);      
    }).catch(
      e => console.log("Failed to run createClient", e)
    );
  }

  consultarUnidades(i : number, rol : string, ofContable : string, oGestor : string){
    try {

      console.log('consultarUnidades: '+ i);

      const options= {};
      const extraHeaders= {};
      
      const body = {
        Rol: rol,
        OficinaContable: ofContable,
        OrganoGestor: oGestor,
      };

      this.client.call('ConsultarUnidades', body, options, extraHeaders).subscribe(res => {   
        this.consultarUnidadesResponse(i, res);
      }, err => console.log(err));

    } catch (err){
      console.log('Error en newRequest: ' + err); 
    }
  }  

  async consultarUnidadesResponse(i : number, res: { result: { ConsultarUnidadesResult: any; }; }){
    try
    {
      console.log('consultarUnidadesResponse: '+ i);

      let admCentres = res.result.ConsultarUnidadesResult;             
      
      let centreUnidades: { centreCode: any; centreDescription: any; rolTypeCode: any; }[] = [];      

      let item = {
        centreCode: "",
        centreDescription: this.translate.instant("Seleccione"),
        rolTypeCode: ""
      };
      centreUnidades.push(item);

      for (let u = 0; u < admCentres.Unidades.Unidad.length; u++) {
        let unit = admCentres.Unidades.Unidad[u];
        if (unit != null){
          let item = {
            centreCode: unit.DIR3,
            centreDescription: unit.Descripcion,
            rolTypeCode: unit.Rol
          };

          centreUnidades.push(item);      
        }
      }
                
      if (centreUnidades != null){
        if (this.centres.length < 3){          
          this.centres.push(centreUnidades);          
        }
        else{
          this.centres[i] = centreUnidades;
        }        
      }

      console.log('Tras carga: ' + this.cSelectedOption[i]);

      this.cSelectedOption[i] = "";

      console.log('Borrado tras: '+ i);
    }
    catch (e){
      console.log('Patch CentreCode, Rol, Name: ' + e); 
    } 
  }

  centreCodeChanged(i : number, event: any){  
    console.log('centreCodeChanged: '+ i); 
    if (i == (CentreTypes.UnidadTramitadora-1)){
      return;
    }
    
    if (this.cSelectedOption[i] == ""){
      this.deseleccionarCentres(++i);
    }
    
    NsGet.administrativeCentres.controls[i].get('CentreCode').get("_text").patchValue(this.cSelectedOption[i]);
    NsGet.administrativeCentres.controls[i].get('RoleTypeCode').get("_text").patchValue(this.roleAdaptor(i));
    NsGet.administrativeCentres.controls[i].get('Name').get("_text").patchValue(this.centres[i][event.target["selectedIndex"]].centreDescription);    

    if (i == (CentreTypes.UnidadTramitadora -1)){
      return;
    }

    if ((i == (CentreTypes.OrganoGestor -1)) && (this.cSelectedOption[i] != "")){     
      let ofContable = NsGet.administrativeCentres.controls[CentreTypes.OficinaContable-1].get('CentreCode').get("_text").value;
      let oGestor = NsGet.administrativeCentres.controls[CentreTypes.OrganoGestor-1].get('CentreCode').get("_text").value;
      this.consultarUnidades(++i, CentreTypes.UnidadTramitadora.toString(), ofContable, oGestor);
    }

    if ((i == (CentreTypes.OficinaContable - 1)) && (this.cSelectedOption[i] != "")){
      let ofContable = NsGet.administrativeCentres.controls[CentreTypes.OficinaContable-1].get('CentreCode').get("_text").value;
      let oGestor = "";
      this.consultarUnidades((i+1), CentreTypes.OrganoGestor.toString(), ofContable, oGestor);
    }
  }

  deseleccionarCentres(i: number) {
    if (i == CentreTypes.UnidadTramitadora){      
      return;
    }

    let centreUnidades: { centreCode: any; centreDescription: any; rolTypeCode: any; }[] = [];
    let item = {
      centreCode: "",
      centreDescription: this.translate.instant('Seleccione'),
      rolTypeCode: ""
    };
    centreUnidades.push(item);
    if (centreUnidades != null){
      if (this.centres.length < CentreTypes.length){
        this.centres.push(centreUnidades);
      }
      else{
        this.centres[i] = centreUnidades;
      }

      this.cSelectedOption[i] = item.centreCode;
    }

    if (i == CentreTypes.OficinaContable){      
      this.deseleccionarCentres(CentreTypes.UnidadTramitadora-1);
    }
    
  }

  inicializarCentre(i: number){
    this.deseleccionarCentres(i);
  }

  roleAdaptor(i : number) : string {
    let rolType: string;
    switch (i)
    {
      case CentreTypes.OficinaContable - 1: {rolType = '01'; break;}
      case CentreTypes.OrganoGestor - 1: {rolType = '02'; break;}
      case CentreTypes.UnidadTramitadora - 1: {rolType = '03'; break;}
      //case 4: {rolType = '04'; break;}
      //case 5: {rolType = '05'; break;}
      default : {rolType = '01';}
    }

    return rolType;
  }

  nextRoleTypeAdaptor(rolType : string) : string {
    let rol : string;
    switch (rolType)
    {
      case '01': {rol = CentreTypes.OrganoGestor.toString(); break;}
      case '02': {rol = CentreTypes.UnidadTramitadora.toString(); break;}
      //case '03': {rol = "4"; break;}
      //case '04': {rol = "5"; break;}
      //case '05': {rol = "0"; break;}
      default : {rol = CentreTypes.OficinaContable.toString();}
    }

    return rol;
  }

  administrativeCentreChanged(i : number, event: any){
    console.log('administrativeCentreChanged: '+ i); 
  }
  
  get Nsfg() {
    return Nsfg;
  }

  get AC() {
    return AdministrativeCentresComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.administrativeCentresFormGroup = NsGet.adminCentres as FormGroup;
    console.log('ngOnInit'); 
  }

  ngOnChanges() {
    console.log('ngOnChanges'); 
  }

}

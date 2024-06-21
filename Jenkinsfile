
@Library("gn-jenkinspipeline-library@Pipeline_NET") _

def virtualDirPostFix = ("${env.BRANCH_NAME}" == "master") ? "" : "_${env.BRANCH_NAME}"

def userParam = [
    FicheroSolucion: "FacturaE.sln", 
    Unidad: "Economia", 
	Producto: "FacturaE",
    VersionBase:"0.1.0",
	ConfiguracionOpcional: [ 
        SonarExclusions: ['**/*.js'],
        DirectoriosAExcluir : [ 'obj', '"Web References"', 'Properties', 'ClientApp'],
        VersionarAssemblyVersion: false
    ], 
    Componentes: [
		[NombreProyecto: "FacturaE", Despliegue: [TipoServidor: "Frontal", TipoComponente: "ComponenteIIS", SitioWeb: [DirectorioVirtual: "FacturaE${virtualDirPostFix}"]]]
	]
]

buildAndDeploy(userParam, {
/* preBuild */
	bat('nvm list')
	dir('ClientApp'){
		bat("npm install --no-audit --no-fund --force")
		bat("npm run publish -- --base-href=/FacturaE${virtualDirPostFix}/")		
		bat("DEL ..\\FacturaE\\*.js | DEL ..\\FacturaE\\*.css")
		bat("DEL ..\\*.js | DEL ..\\*.css")
		bat("xcopy /x /y /s dist\\*.* ..\\FacturaE")
	}
},
{/* postBuild  */
	userParam.Componentes.findAll{it.Despliegue.TipoComponente=="ComponenteIIS"}.each{xmlFileUpdate(["XPath=//configuration/system.web/compilation", "Key=debug", "Operation=RemoveAttribute", "FileName=${it.NombreProyecto}\\Web.config"])}
},
{/* postDeploy */})

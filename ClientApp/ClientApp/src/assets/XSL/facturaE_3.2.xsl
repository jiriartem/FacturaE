<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0"
xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:msxsl="urn:schemas-microsoft-com:xslt"
  xmlns:local="urn:local" extension-element-prefixes="msxsl">

  <xsl:decimal-format name="euro" decimal-separator="," grouping-separator="."/>

  <msxsl:script language="CSharp" implements-prefix="local">
    public string date()
    {
    return DateTime.Now.ToString("dd/MM/yyyy");
    }

    public string time()
    {
    return DateTime.Now.ToString("HH:mm:ss");
    }

    public string formatDate(string date)
    {
    return date.Substring(8,2) + "/" + date.Substring(5,2) + "/" + date.Substring(0,4);
    }

    ////
    int segmentCount = 0;

    public int AddSegments(int addition)
    {
    segmentCount = segmentCount + addition;
    return segmentCount;
    }

    public int GetSegmentsCount()
    {
    return segmentCount;
    }

  </msxsl:script>

  <xsl:template match="/">
    <html xml:lang="es-es">

      <head>

      </head>

      <xsl:variable name="ROOT" select="."/>

      <body style="font-family: Arial, Helvetica, sans-serif;">

        <xsl:for-each select="*/Invoices/Invoice">

          <table cellpadding="0" cellspacing="0" style="width:96%;">
            <tr>
              <td height="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;border-style-top:solid;border-color-top:black;border-width-top:1px;" colspan="6">

              </td>
            </tr>
            <tr>
              <td width="5px" style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap" width="115px">
                Nº Factura
              </td>
              <td width="2%" style="background-color:#DDDDDD;">
                &#160;&#160;
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                <xsl:choose>
                  <xsl:when test="string(normalize-space(InvoiceHeader/InvoiceNumber))">
                    <xsl:value-of select="InvoiceHeader/InvoiceNumber"/>
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 11px;" align="justify" rowspan="9" valign="top" width="240px">
                Generado el <xsl:value-of select="local:date()"/> a las <xsl:value-of select="local:time()"/> a partir de los datos de la FacturaE enviada por el proveedor.
                <table cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap" height="7px">
                      &#160;
                    </td>
                  </tr>
                </table>
                <table cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap" width="75px">
                      Nº RF
                    </td>
                    <td style="text-align: left;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                      <xsl:choose>
                        <xsl:when test="string(normalize-space($ROOT/*/NumeroRF))">
                          <xsl:value-of select="$ROOT/*/NumeroRF"/>
                        </xsl:when>
                        <xsl:otherwise>
                          -
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td height="2px" style="background-color:#DDDDDD;">

                    </td>
                    <td></td>
                  </tr>
                  <tr>
                    <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                      Nº Registra
                    </td>
                    <td style="text-align: left;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                      <xsl:choose>
                        <xsl:when test="string(normalize-space($ROOT/*/NumeroRegistra))">
                          <xsl:value-of select="$ROOT/*/NumeroRegistra"/>
                        </xsl:when>
                        <xsl:otherwise>
                          -
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td height="2px" style="background-color:#DDDDDD;">

                    </td>
                    <td></td>
                  </tr>
                  <tr>
                    <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                      Nº FACe
                    </td>
                    <td style="text-align: left;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                      <xsl:choose>
                        <xsl:when test="string(normalize-space($ROOT/*/NumeroFacturaFACe))">
                          <xsl:value-of select="$ROOT/*/NumeroFacturaFACe"/>
                        </xsl:when>
                        <xsl:otherwise>
                          -
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td height="2px" style="background-color:#DDDDDD;">

                    </td>
                    <td></td>
                  </tr>
                  <tr>
                    <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                      P. facturado
                    </td>
                    <td style="text-align: left;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                      <xsl:choose>
                        <xsl:when test="string(normalize-space(InvoiceIssueData/InvoicingPeriod/StartDate))">
                          <xsl:value-of select="InvoiceIssueData/InvoicingPeriod/StartDate"/>
                          /
                          <xsl:value-of select="InvoiceIssueData/InvoicingPeriod/EndDate"/>
                        </xsl:when>
                        <xsl:otherwise>
                          -
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                </table>
              </td>
              <td width="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <!--<tr>
              <td width="5px" style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td colspan="3" height="1px" style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">

              </td>
              <td width="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>-->
            <tr>
              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                Nº Serie
              </td>
              <td style="background-color:#DDDDDD;">
                <xsl:text> </xsl:text>
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                <xsl:choose>
                  <xsl:when test="string(normalize-space(InvoiceHeader/InvoiceSeriesCode))">
                    <xsl:value-of select="InvoiceHeader/InvoiceSeriesCode"/>
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td width="5px" style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td colspan="3" height="2px" style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">

              </td>
              <td width="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                Tipo Factura
              </td>
              <td style="background-color:#DDDDDD;">
                <xsl:text> </xsl:text>
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                <xsl:choose>
                  <xsl:when test="string(normalize-space(InvoiceHeader/InvoiceClass))">
                    <xsl:choose>
                      <xsl:when test="InvoiceHeader/InvoiceClass = 'OO'">
                        <xsl:text>Original</xsl:text>
                      </xsl:when>
                      <xsl:when test="InvoiceHeader/InvoiceClass = 'OR'">
                        <xsl:text>Rectificativa Tipo </xsl:text>
                        <xsl:value-of select="InvoiceHeader/Corrective/CorrectionMethod"/>
                      </xsl:when>
                      <xsl:when test="InvoiceHeader/InvoiceClass = 'OC'">
                        <xsl:text>Recapitulativa</xsl:text>
                      </xsl:when>
                      <xsl:when test="InvoiceHeader/InvoiceClass = 'CO'">
                        <xsl:text>Copia Original</xsl:text>
                      </xsl:when>
                      <xsl:when test="InvoiceHeader/InvoiceClass = 'CR'">
                        <xsl:text>Copia Rectificativa Tipo </xsl:text>
                        <xsl:value-of select="InvoiceHeader/Corrective/CorrectionMethod"/>
                      </xsl:when>
                      <xsl:when test="InvoiceHeader/InvoiceClass = 'CC'">
                        <xsl:text>Copia Recapitulativa</xsl:text>
                      </xsl:when>
                    </xsl:choose>
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td width="5px" style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td colspan="3" height="3px" style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">

              </td>
              <td width="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                Factura Rectificada
              </td>
              <td style="background-color:#DDDDDD;">
                <xsl:text> </xsl:text>
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                <xsl:choose>
                  <xsl:when test="InvoiceHeader/Corrective/CorrectionMethod = '01'">
                    <xsl:choose>
                      <xsl:when test="$ROOT/*/FacturaRectificadaOK = 'OK'">
                        <xsl:choose>
                          <xsl:when test="string(normalize-space($ROOT/*/FacturaRectificada))">
                            <xsl:value-of select="$ROOT/*/FacturaRectificada"/>
                          </xsl:when>
                          <xsl:otherwise>
                            -
                          </xsl:otherwise>
                        </xsl:choose>
                      </xsl:when>
                      <xsl:otherwise>
                        Factura de referencia no vigente en el sistema
                      </xsl:otherwise>
                    </xsl:choose>
                  </xsl:when>
                  <xsl:when test="InvoiceHeader/Corrective/CorrectionMethod = '02'">
                    <xsl:choose>
                      <xsl:when test="string(normalize-space($ROOT/*/FacturaRectificada))">
                        <xsl:value-of select="$ROOT/*/FacturaRectificada"/>
                      </xsl:when>
                      <xsl:otherwise>
                        -
                      </xsl:otherwise>
                    </xsl:choose>
                  </xsl:when>
                  <xsl:when test="InvoiceHeader/Corrective/CorrectionMethod = '03'">
                    <xsl:text>No Referenciada</xsl:text>
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td width="5px" style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td colspan="3" height="3px" style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">

              </td>
              <td width="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                Fecha de emisión
              </td>
              <td style="background-color:#DDDDDD;">
                <xsl:text> </xsl:text>
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                <xsl:choose>
                  <xsl:when test="string(normalize-space(InvoiceIssueData/IssueDate))">
                    <xsl:value-of select="local:formatDate(InvoiceIssueData/IssueDate)"/>
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;background-color:#DDDDDD;">

              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;" nowrap="nowrap">
                Fecha legal
              </td>
              <td style="background-color:#DDDDDD;">
                <xsl:text> </xsl:text>
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 12px;">
                <xsl:choose>
                  <xsl:when test="string(normalize-space($ROOT/*/FechaLegal))">
                    <xsl:value-of select="$ROOT/*/FechaLegal"/>
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;">

              </td>
            </tr>
            <tr>
              <td height="5px" style="border-style-right:solid;border-color-right:black;border-width-right:1px;border-style-left:solid;border-color-left:black;border-width-left:1px;border-style-bottom:solid;border-color-bottom:black;border-width-bottom:1px;background-color:#DDDDDD;" colspan="6">

              </td>
            </tr>
          </table>

          <table width="100%">
            <tr>
              <td height="30px">

              </td>
            </tr>
          </table>

          <table cellpadding="0" cellspacing="0">
            <tr>
              <td width="48%" valign="top">
                <table cellpadding="2" cellspacing="0">
                  <tr>
                    <td colspan="2" style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;border-style-left:solid;border-color-left:black;border-width-left:1px;padding-left: 5px;">
                      Emisor
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:8px;">

                    </td>
                    <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/Name"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/FirstSurname"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/SecondSurname"/>
                        </xsl:when>
                        <xsl:otherwise>
                          <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/CorporateName"/>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:value-of select="$ROOT/*/Parties/SellerParty/TaxIdentification/TaxIdentificationNumber"/>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <!--SI ES PERSONA FISICA-->
                        <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:choose>
                            <!--SI RESIDE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/AddressInSpain/Address"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/Address"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/Address"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:when>
                        <!--SI ES JURIDICA-->
                        <xsl:otherwise>
                          <xsl:choose>
                            <!--SI RESIDE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/AddressInSpain/Address"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/Address"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/Address"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <!--SI ES PERSONA FISICA-->
                        <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/AddressInSpain/Town"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:when>
                        <!--SI ES JURIDICA-->
                        <xsl:otherwise>
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/AddressInSpain/Town"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <!--SI ES PERSONA FISICA-->
                        <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/AddressInSpain/PostCode"/>
                              <xsl:text> - </xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/AddressInSpain/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/AddressInSpain/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:when>
                        <!--SI ES JURIDICA-->
                        <xsl:otherwise>
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/AddressInSpain/PostCode"/>
                              <xsl:text> - </xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/AddressInSpain/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/AddressInSpain/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <!--INICIO CONTACTO EMISOR-->
                  <xsl:choose>
                    <!--SI ES PERSONA FISICA-->
                    <xsl:when test="$ROOT/*/Parties/SellerParty/TaxIdentification/PersonTypeCode = 'F'">
                      <!--SI HAY DATOS DE CONTACTO-->
                      <xsl:if test="count($ROOT/*/Parties/SellerParty/Individual/ContactDetails) &gt; 0">
                        <tr>
                          <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                          </td>
                          <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                            Contacto
                          </td>
                        </tr>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/Individual/ContactDetails/ContactPersons))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/ContactDetails/ContactPersons"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/Individual/ContactDetails/Telephone))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Tel: <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/ContactDetails/Telephone"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/Individual/ContactDetails/TeleFax))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Fax: <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/ContactDetails/TeleFax"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/Individual/ContactDetails/ElectronicMail))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Mail: <xsl:value-of select="$ROOT/*/Parties/SellerParty/Individual/ContactDetails/ElectronicMail"/>
                            </td>
                          </tr>
                        </xsl:if>
                      </xsl:if>
                    </xsl:when>
                    <!--SI NO ES PERSONA FISICA-->
                    <xsl:otherwise>
                      <!--SI HAY DATOS DE CONTACTO-->
                      <xsl:if test="count($ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails) &gt; 0">
                        <tr>
                          <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                          </td>
                          <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                            Contacto
                          </td>
                        </tr>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/ContactPersons))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/ContactPersons"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/Telephone))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Tel: <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/Telephone"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/TeleFax))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Fax: <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/TeleFax"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/ElectronicMail))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Mail: <xsl:value-of select="$ROOT/*/Parties/SellerParty/LegalEntity/ContactDetails/ElectronicMail"/>
                            </td>
                          </tr>
                        </xsl:if>
                      </xsl:if>
                    </xsl:otherwise>
                  </xsl:choose>
                  <!--FIN CONTACTO EMISOR-->
                </table>
              </td>
              <td width="2%" valign="top">
              </td>
              <td width="48%" valign="top">
                <table cellpadding="2" cellspacing="0">
                  <tr>
                    <td colspan="2" style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;border-style-left:solid;border-color-left:black;border-width-left:1px;padding-left: 5px;">
                      Ud. Tramitadora
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:10px;">

                    </td>
                    <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                        <xsl:choose>
                          <xsl:when test="RoleTypeCode = '03'">
                            <xsl:choose>
                              <xsl:when test="string(normalize-space(CentreDescription))">
                                <xsl:value-of select="CentreDescription"/>
                              </xsl:when>
                              <xsl:otherwise>
                                <xsl:value-of select="Name"/>
                                <xsl:text> </xsl:text>
                                <xsl:value-of select="FirstSurname"/>
                                <xsl:text> </xsl:text>
                                <xsl:value-of select="SecondSurname"/>
                              </xsl:otherwise>
                            </xsl:choose>
                          </xsl:when>
                        </xsl:choose>
                      </xsl:for-each>
                    </td>
                  </tr>
                  <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                    <xsl:choose>
                      <xsl:when test="RoleTypeCode = '03'">
                        <xsl:if test="string(normalize-space(ContactDetails/AdditionalContactDetails))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:10px;">

                            </td>
                            <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                              <xsl:value-of select="ContactDetails/AdditionalContactDetails"/>
                            </td>
                          </tr>
                        </xsl:if>
                      </xsl:when>
                    </xsl:choose>
                  </xsl:for-each>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:value-of select="$ROOT/*/Parties/BuyerParty/TaxIdentification/TaxIdentificationNumber"/>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                        <xsl:choose>
                          <xsl:when test="RoleTypeCode = '03'">
                            <xsl:if test="count(AddressInSpain) &gt; 0">
                              <xsl:value-of select="AddressInSpain/Address"/>
                            </xsl:if>
                            <xsl:if test="count(OverseasAddress) &gt; 0">
                              <xsl:value-of select="OverseasAddress/Address"/>
                            </xsl:if>
                          </xsl:when>
                        </xsl:choose>
                      </xsl:for-each>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                        <xsl:choose>
                          <xsl:when test="RoleTypeCode = '03'">
                            <xsl:if test="count(AddressInSpain) &gt; 0">
                              <xsl:value-of select="AddressInSpain/Town"/>
                            </xsl:if>
                            <xsl:if test="count(OverseasAddress) &gt; 0">
                              <xsl:value-of select="OverseasAddress/PostCodeAndTown"/>
                            </xsl:if>
                          </xsl:when>
                        </xsl:choose>
                      </xsl:for-each>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                        <xsl:choose>
                          <xsl:when test="RoleTypeCode = '03'">
                            <xsl:if test="count(AddressInSpain) &gt; 0">
                              <xsl:value-of select="AddressInSpain/PostCode"/>
                              <xsl:text> - </xsl:text>
                              <xsl:value-of select="AddressInSpain/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="AddressInSpain/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:if>
                            <xsl:if test="count(OverseasAddress) &gt; 0">
                              <xsl:value-of select="OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:if>
                          </xsl:when>
                        </xsl:choose>
                      </xsl:for-each>
                    </td>
                  </tr>
                  <!--INICIO CONTACTO UD TRAMITADORA-->
                  <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                    <xsl:choose>
                      <xsl:when test="RoleTypeCode = '03'">
                        <xsl:if test="count(ContactDetails/ContactPersons) &gt; 0 or count(ContactDetails/Telephone) &gt; 0 or count(ContactDetails/TeleFax) &gt; 0 or count(ContactDetails/ElectronicMail) &gt; 0">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                              Contacto
                            </td>
                          </tr>
                          <xsl:if test="string(normalize-space(ContactDetails/ContactPersons))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                <xsl:value-of select="ContactDetails/ContactPersons"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space(ContactDetails/Telephone))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Tel: <xsl:value-of select="ContactDetails/Telephone"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space(ContactDetails/TeleFax))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Fax: <xsl:value-of select="ContactDetails/TeleFax"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space(ContactDetails/ElectronicMail))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Mail: <xsl:value-of select="ContactDetails/ElectronicMail"/>
                              </td>
                            </tr>
                          </xsl:if>
                        </xsl:if>
                      </xsl:when>
                    </xsl:choose>
                  </xsl:for-each>
                  <!--FIN CONTACTO UD TRAMITADORA-->
                </table>
              </td>
            </tr>
          </table>

          <table width="100%">
            <tr>
              <td height="10px">

              </td>
            </tr>
          </table>


          <table cellpadding="0" cellspacing="0">
            <tr>
              <td width="48%" valign="top">
                <xsl:if test="$ROOT/*/FileHeader/InvoiceIssuerType = 'TE'">
                  <table cellpadding="2" cellspacing="0">
                    <tr>
                      <td colspan="2" style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;border-style-left:solid;border-color-left:black;border-width-left:1px;padding-left: 5px;">
                        Representante
                      </td>
                    </tr>
                    <tr>
                      <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:10px;">

                      </td>
                      <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                        <xsl:choose>
                          <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/PersonTypeCode = 'F'">
                            <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/Name"/>
                            <xsl:text> </xsl:text>
                            <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/FirstSurname"/>
                            <xsl:text> </xsl:text>
                            <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/SecondSurname"/>
                          </xsl:when>
                          <xsl:otherwise>
                            <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/CorporateName"/>
                          </xsl:otherwise>
                        </xsl:choose>
                      </td>
                    </tr>
                    <tr>
                      <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                      </td>
                      <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                        <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/TaxIdentificationNumber"/>
                      </td>
                    </tr>
                    <tr>
                      <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                      </td>
                      <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                        <xsl:choose>
                          <!--SI ES PERSONA FISICA-->
                          <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/PersonTypeCode = 'F'">
                            <xsl:choose>
                              <!--SI RESIDE EN ESPAÑA-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'R'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/AddressInSpain/Address"/>
                              </xsl:when>
                              <!--SI ES EXTRANJERO-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'E'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/Address"/>
                              </xsl:when>
                              <!--SI RESIDE EN LA UE-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'U'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/Address"/>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:when>
                          <!--SI ES JURIDICA-->
                          <xsl:otherwise>
                            <xsl:choose>
                              <!--SI RESIDE EN ESPAÑA-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'R'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/AddressInSpain/Address"/>
                              </xsl:when>
                              <!--SI ES EXTRANJERO-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'E'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/Address"/>
                              </xsl:when>
                              <!--SI RESIDE EN LA UE-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'U'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/Address"/>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:otherwise>
                        </xsl:choose>
                      </td>
                    </tr>
                    <tr>
                      <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                      </td>
                      <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                        <xsl:choose>
                          <!--SI ES PERSONA FISICA-->
                          <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/PersonTypeCode = 'F'">
                            <xsl:choose>
                              <!--SI ES RESIDENTE EN ESPAÑA-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'R'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/AddressInSpain/Town"/>
                              </xsl:when>
                              <!--SI ES EXTRANJERO-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'E'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/PostCodeAndTown"/>
                              </xsl:when>
                              <!--SI RESIDE EN LA UE-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'U'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/PostCodeAndTown"/>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:when>
                          <!--SI ES JURIDICA-->
                          <xsl:otherwise>
                            <xsl:choose>
                              <!--SI ES RESIDENTE EN ESPAÑA-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'R'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/AddressInSpain/Town"/>
                              </xsl:when>
                              <!--SI ES EXTRANJERO-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'E'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/PostCodeAndTown"/>
                              </xsl:when>
                              <!--SI RESIDE EN LA UE-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'U'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/PostCodeAndTown"/>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:otherwise>
                        </xsl:choose>
                      </td>
                    </tr>
                    <tr>
                      <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                      </td>
                      <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                        <xsl:choose>
                          <!--SI ES PERSONA FISICA-->
                          <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/PersonTypeCode = 'F'">
                            <xsl:choose>
                              <!--SI ES RESIDENTE EN ESPAÑA-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'R'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/AddressInSpain/PostCode"/>
                                <xsl:text> - </xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/AddressInSpain/Province"/>
                                <xsl:text> (</xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/AddressInSpain/CountryCode"/>
                                <xsl:text>)</xsl:text>
                              </xsl:when>
                              <!--SI ES EXTRANJERO-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'E'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/Province"/>
                                <xsl:text> (</xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/CountryCode"/>
                                <xsl:text>)</xsl:text>
                              </xsl:when>
                              <!--SI RESIDE EN LA UE-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'U'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/Province"/>
                                <xsl:text> (</xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/OverseasAddress/CountryCode"/>
                                <xsl:text>)</xsl:text>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:when>
                          <!--SI ES JURIDICA-->
                          <xsl:otherwise>
                            <xsl:choose>
                              <!--SI ES RESIDENTE EN ESPAÑA-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'R'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/AddressInSpain/PostCode"/>
                                <xsl:text> - </xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/AddressInSpain/Province"/>
                                <xsl:text> (</xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/AddressInSpain/CountryCode"/>
                                <xsl:text>)</xsl:text>
                              </xsl:when>
                              <!--SI ES EXTRANJERO-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'E'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/Province"/>
                                <xsl:text> (</xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/CountryCode"/>
                                <xsl:text>)</xsl:text>
                              </xsl:when>
                              <!--SI RESIDE EN LA UE-->
                              <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/ResidenceTypeCode = 'U'">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/Province"/>
                                <xsl:text> (</xsl:text>
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/OverseasAddress/CountryCode"/>
                                <xsl:text>)</xsl:text>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:otherwise>
                        </xsl:choose>
                      </td>
                    </tr>
                    <!--INICIO CONTACTO THIRDPARTY-->
                    <xsl:choose>
                      <!--SI ES PERSONA FISICA-->
                      <xsl:when test="$ROOT/*/FileHeader/ThirdParty/TaxIdentification/PersonTypeCode = 'F'">
                        <!--SI HAY DATOS DE CONTACTO-->
                        <xsl:if test="count($ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails) &gt; 0">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                              Contacto
                            </td>
                          </tr>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/ContactPersons))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/ContactPersons"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/Telephone))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Tel: <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/Telephone"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/TeleFax))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Fax: <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/TeleFax"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/ElectronicMail))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Mail: <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/Individual/ContactDetails/ElectronicMail"/>
                              </td>
                            </tr>
                          </xsl:if>
                        </xsl:if>
                      </xsl:when>
                      <!--SI NO ES PERSONA FISICA-->
                      <xsl:otherwise>
                        <!--SI HAY DATOS DE CONTACTO-->
                        <xsl:if test="count($ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails) &gt; 0">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                              Contacto
                            </td>
                          </tr>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/ContactPersons))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/ContactPersons"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/Telephone))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Tel: <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/Telephone"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/TeleFax))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Fax: <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/TeleFax"/>
                              </td>
                            </tr>
                          </xsl:if>
                          <xsl:if test="string(normalize-space($ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/ElectronicMail))">
                            <tr>
                              <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                              </td>
                              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                                Mail: <xsl:value-of select="$ROOT/*/FileHeader/ThirdParty/LegalEntity/ContactDetails/ElectronicMail"/>
                              </td>
                            </tr>
                          </xsl:if>
                        </xsl:if>
                      </xsl:otherwise>
                    </xsl:choose>
                    <!--FIN CONTACTO THIRDPARTY-->
                  </table>
                </xsl:if>
              </td>
              <td width="2%" valign="top">
              </td>
              <td width="48%" valign="top">
                <table cellpadding="2" cellspacing="0">
                  <tr>
                    <td colspan="2" style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;border-style-left:solid;border-color-left:black;border-width-left:1px;padding-left: 5px;">
                      Cliente
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:8px;">

                    </td>
                    <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/Name"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/FirstSurname"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/SecondSurname"/>
                        </xsl:when>
                        <xsl:otherwise>
                          <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/CorporateName"/>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/AdditionalContactDetails))">
                    <tr>
                      <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:8px;">

                      </td>
                      <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                        <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/AdditionalContactDetails"/>
                      </td>
                    </tr>
                  </xsl:if>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:value-of select="$ROOT/*/Parties/BuyerParty/TaxIdentification/TaxIdentificationNumber"/>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <!--SI ES PERSONA FISICA-->
                        <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:choose>
                            <!--SI RESIDE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/AddressInSpain/Address"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/Address"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/Address"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:when>
                        <!--SI ES JURIDICA-->
                        <xsl:otherwise>
                          <xsl:choose>
                            <!--SI RESIDE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/AddressInSpain/Address"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/Address"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/Address"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <!--SI ES PERSONA FISICA-->
                        <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/AddressInSpain/Town"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:when>
                        <!--SI ES JURIDICA-->
                        <xsl:otherwise>
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/AddressInSpain/Town"/>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/PostCodeAndTown"/>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;border-left: solid 1px #000000;padding-left: 10px;">
                      <xsl:choose>
                        <!--SI ES PERSONA FISICA-->
                        <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/PersonTypeCode = 'F'">
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/AddressInSpain/PostCode"/>
                              <xsl:text> - </xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/AddressInSpain/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/AddressInSpain/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:when>
                        <!--SI ES JURIDICA-->
                        <xsl:otherwise>
                          <xsl:choose>
                            <!--SI ES RESIDENTE EN ESPAÑA-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'R'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/AddressInSpain/PostCode"/>
                              <xsl:text> - </xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/AddressInSpain/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/AddressInSpain/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI ES EXTRANJERO-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'E'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                            <!--SI RESIDE EN LA UE-->
                            <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/ResidenceTypeCode = 'U'">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/Province"/>
                              <xsl:text> (</xsl:text>
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/OverseasAddress/CountryCode"/>
                              <xsl:text>)</xsl:text>
                            </xsl:when>
                          </xsl:choose>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <!--INICIO CONTACTO RECEPTOR-->
                  <xsl:choose>
                    <!--SI ES PERSONA FISICA-->
                    <xsl:when test="$ROOT/*/Parties/BuyerParty/TaxIdentification/PersonTypeCode = 'F'">
                      <!--SI HAY DATOS DE CONTACTO-->
                      <xsl:if test="count($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/ContactPersons) &gt; 0 or count($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/Telephone) &gt; 0 or count($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/TeleFax) &gt; 0 or count($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/ElectronicMail) &gt; 0">
                        <tr>
                          <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                          </td>
                          <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                            Contacto
                          </td>
                        </tr>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/ContactPersons))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/ContactDetails/ContactPersons"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/Telephone))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Tel: <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/ContactDetails/Telephone"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/TeleFax))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Fax: <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/ContactDetails/TeleFax"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/Individual/ContactDetails/ElectronicMail))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Mail: <xsl:value-of select="$ROOT/*/Parties/BuyerParty/Individual/ContactDetails/ElectronicMail"/>
                            </td>
                          </tr>
                        </xsl:if>
                      </xsl:if>
                    </xsl:when>
                    <!--SI NO ES PERSONA FISICA-->
                    <xsl:otherwise>
                      <!--SI HAY DATOS DE CONTACTO-->
                      <xsl:if test="count($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/ContactPersons) &gt; 0 or count($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/Telephone) &gt; 0 or count($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/TeleFax) &gt; 0 or count($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/ElectronicMail) &gt; 0">
                        <tr>
                          <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                          </td>
                          <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;padding-left: 10px;">
                            Contacto
                          </td>
                        </tr>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/ContactPersons))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/ContactPersons"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/Telephone))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Tel: <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/Telephone"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/TeleFax))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Fax: <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/TeleFax"/>
                            </td>
                          </tr>
                        </xsl:if>
                        <xsl:if test="string(normalize-space($ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/ElectronicMail))">
                          <tr>
                            <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;">

                            </td>
                            <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                              Mail: <xsl:value-of select="$ROOT/*/Parties/BuyerParty/LegalEntity/ContactDetails/ElectronicMail"/>
                            </td>
                          </tr>
                        </xsl:if>
                      </xsl:if>
                    </xsl:otherwise>
                  </xsl:choose>
                  <!--FIN CONTACTO RECEPTOR-->
                </table>
              </td>
            </tr>
          </table>

          <table width="100%">
            <tr>
              <td height="30px">

              </td>
            </tr>
          </table>

          <table cellpadding="5" cellspacing="0" style="width:96%; border-color: #000000; border-style: solid; border-width: 1px;">
            <tr>
              <td style="background-color:#DDDDDD;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;background-image: url('fg.png');white-space: nowrap;" width="160px" align="right" valign="top">
                Org. Gestor
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;white-space: nowrap;" width="47%" valign="top">
                <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                  <xsl:choose>
                    <xsl:when test="RoleTypeCode = '02'">
                      <xsl:value-of select="CentreCode"/>
                      <xsl:choose>
                        <xsl:when test="string(normalize-space(CentreDescription))">
                          &#160;-&#160;<xsl:value-of select="CentreDescription"/>
                        </xsl:when>
                        <xsl:otherwise>
                          &#160;-&#160;<xsl:value-of select="Name"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="FirstSurname"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="SecondSurname"/>
                        </xsl:otherwise>
                      </xsl:choose>
                    </xsl:when>
                  </xsl:choose>
                </xsl:for-each>
              </td>
              <td style="background-color:#DDDDDD;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;background-image: url('fg.png');white-space: nowrap;" align="right" valign="top" width="150px">
                Ud. Tramitadora
              </td>
              <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;white-space: nowrap;" width="47%" valign="top">
                <xsl:for-each select="$ROOT/*/Parties/BuyerParty/AdministrativeCentres/AdministrativeCentre">
                  <xsl:choose>
                    <xsl:when test="RoleTypeCode = '03'">
                      <xsl:value-of select="CentreCode"/>
                      <xsl:choose>
                        <xsl:when test="string(normalize-space(CentreDescription))">
                          &#160;-&#160;<xsl:value-of select="CentreDescription"/>
                        </xsl:when>
                        <xsl:otherwise>
                          &#160;-&#160;<xsl:value-of select="Name"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="FirstSurname"/>
                          <xsl:text> </xsl:text>
                          <xsl:value-of select="SecondSurname"/>
                        </xsl:otherwise>
                      </xsl:choose>
                    </xsl:when>
                  </xsl:choose>
                </xsl:for-each>
              </td>
            </tr>
            <tr>
              <td style="background-color:#DDDDDD;border-style-right:solid;border-color-right:black;border-width-right:1px;border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;background-image: url('fg.png');white-space: nowrap;" width="160px" align="right" valign="top">
                Código asignación
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;white-space: nowrap;" valign="top">
                <xsl:choose>
                  <xsl:when test="string(normalize-space(Items/InvoiceLine/ReceiverContractReference))">
                    <xsl:value-of select="Items/InvoiceLine/ReceiverContractReference"/>&#160;
                  </xsl:when>
                  <xsl:otherwise>
                    -
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td style="background-color:#DDDDDD;border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;background-image: url('fg.png');white-space: nowrap;" align="right" valign="top">
                Moneda
              </td>
              <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;white-space: nowrap;" valign="top">
                <xsl:value-of select="InvoiceIssueData/InvoiceCurrencyCode"/>&#160;
              </td>
            </tr>
            <xsl:choose>
              <xsl:when test="string(normalize-space(AdditionalData/InvoiceAdditionalInformation))">
                <tr>
                  <td style="background-color:#DDDDDD;border-style-right:solid;border-color-right:black;border-width-right:1px;border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;font-weight: bold;background-image: url('fg.png');white-space: nowrap;" width="1%" align="right" valign="top">
                    Concepto factura
                  </td>
                  <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 2px;" width="49%" colspan="3" valign="top">
                    <xsl:choose>
                      <xsl:when test="string(normalize-space(AdditionalData/InvoiceAdditionalInformation))">
                        <xsl:value-of select="AdditionalData/InvoiceAdditionalInformation"/>&#160;
                      </xsl:when>
                      <xsl:otherwise>
                        -
                      </xsl:otherwise>
                    </xsl:choose>
                  </td>
                </tr>
              </xsl:when>
            </xsl:choose>
          </table>

          <table width="100%">
            <tr>
              <td height="10px">

              </td>
            </tr>
          </table>

          <table style="border-style:solid;border-color:black;border-width:1px;width:96%;" cellpadding="3" cellspacing="0">
            <tr class="tituloTabla">
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="center">
                Nº
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;white-space: nowrap;" width="15%">
                Concepto
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                Cantidad
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                P. Unitario
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                Total
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                Imp. Bruto
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                % Rep.
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                Imp. Rep.
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                % Ret.
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                Imp. Ret.
              </td>
              <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;width:60px;" class="tituloTabla_Dch" align="center">
                Pedido
              </td>
              <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" align="center">
                Nº Albarán
              </td>
              <!--<td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" align="center">
          Posición
        </td>-->
            </tr>
            <xsl:variable name="i" select="0" />
            <xsl:for-each select="Items/InvoiceLine">
              <tr>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="center" valign="top">
                  <xsl:value-of select = "position()" />
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;padding-left: 2px;" valign="top">
                  <xsl:value-of select="ItemDescription"/>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:value-of select="format-number(Quantity, '#.##0,00', 'euro')"/>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:value-of select="format-number(UnitPriceWithoutTax, '#.##0,00', 'euro')"/>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:value-of select="format-number(TotalCost, '#.##0,00', 'euro')"/>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:value-of select="format-number(GrossAmount, '#.##0,00', 'euro')"/>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:choose>
                    <xsl:when test="count(TaxesOutputs) &gt; 0">
                      <xsl:value-of select="format-number(sum(TaxesOutputs/Tax/TaxRate), '#.##0,00', 'euro')"/>
                    </xsl:when>
                    <xsl:otherwise>
                      -
                    </xsl:otherwise>
                  </xsl:choose>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:choose>
                    <xsl:when test="count(TaxesOutputs) &gt; 0">
                      <xsl:value-of select="format-number(sum(TaxesOutputs/Tax/TaxAmount/TotalAmount), '#.##0,00', 'euro')"/>
                    </xsl:when>
                    <xsl:otherwise>
                      -
                    </xsl:otherwise>
                  </xsl:choose>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:choose>
                    <xsl:when test="count(TaxesWithheld) &gt; 0">
                      <xsl:value-of select="format-number(sum(TaxesWithheld/Tax/TaxRate), '#.##0,00', 'euro')"/>
                    </xsl:when>
                    <xsl:otherwise>
                      -
                    </xsl:otherwise>
                  </xsl:choose>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                  <xsl:choose>
                    <xsl:when test="count(TaxesWithheld) &gt; 0">
                      <xsl:value-of select="format-number(sum(TaxesWithheld/Tax/TaxAmount/TotalAmount), '#.##0,00', 'euro')"/>
                    </xsl:when>
                    <xsl:otherwise>
                      -
                    </xsl:otherwise>
                  </xsl:choose>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="center" valign="top">
                  <xsl:choose>
                    <xsl:when test="string(normalize-space(ReceiverTransactionReference))">
                      <xsl:value-of select="ReceiverTransactionReference"/>
                    </xsl:when>
                    <xsl:otherwise>
                      -
                    </xsl:otherwise>
                  </xsl:choose>
                </td>
                <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;white-space: nowrap;" align="center" valign="top">
                  <xsl:choose>
                    <xsl:when test="string(normalize-space(DeliveryNotesReferences))">
                      <xsl:for-each select="DeliveryNotesReferences/DeliveryNote">
                        <xsl:value-of select="DeliveryNoteNumber"/>
                        <br/>
                      </xsl:for-each>
                    </xsl:when>
                    <xsl:otherwise>
                      -
                    </xsl:otherwise>
                  </xsl:choose>
                </td>
                <!--<td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;white-space: nowrap;" align="center" valign="top">
            <xsl:choose>
              <xsl:when test="string(normalize-space(SequenceNumber))">
                <xsl:value-of select="SequenceNumber"/>&#160;
              </xsl:when>
              <xsl:otherwise>
                -
              </xsl:otherwise>
            </xsl:choose>
          </td>-->
              </tr>
            </xsl:for-each>
          </table>

          <xsl:for-each select="Items/InvoiceLine">
            <xsl:choose>
              <xsl:when test="string(normalize-space(DiscountsAndRebates))">
                <xsl:variable name="headerSegmentCount" select="local:AddSegments(1)"/>
              </xsl:when>
            </xsl:choose>
          </xsl:for-each>

          <xsl:variable name="totalSegmentCount" select="local:GetSegmentsCount()" />
          
          <!--SI HAY DESCUENTOS POR LINEA O GLOBALES, DEJAMOS ESPACIO CON LA TABLA ANTERIOR-->
          <xsl:choose>
            <xsl:when test="$totalSegmentCount>0"> <!--SI HAY DESCUENTOS POR LINEA-->
              <table width="100%">
                <tr>
                  <td height="10px">

                  </td>
                </tr>
              </table>
            </xsl:when>
            <xsl:otherwise> <!--SI NO HAY DESCUENTOS POR LINEA-->
              <xsl:choose>
                <xsl:when test="string(normalize-space(InvoiceTotals/GeneralDiscounts))"> <!--SI HAY DESCUENTOS GLOBALES-->
                  <table width="100%">
                    <tr>
                      <td height="10px">

                      </td>
                    </tr>
                  </table>
                </xsl:when>
              </xsl:choose>
            </xsl:otherwise>
          </xsl:choose>

          <xsl:choose>
            <xsl:when test="$totalSegmentCount>0"> <!--SI HAY DESCUENTOS POR LINEA MOSTRAMOS TABLA CON DESCUENTOS POR LINEA, Y SI HAY CON LOS GLOBALES-->

              <table style="width:96%;" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" valign="top" style="width:49%;">
                    <xsl:choose>
                      <xsl:when test="$totalSegmentCount>0">
                        <table title="Descuentos por línea" style="border-style:solid;border-color:black;border-width:1px;width:100%;" cellpadding="3" cellspacing="0">
                          <tr class="cabecera">
                            <td style="border-style-bottom:solid;border-color-bottom:black;border-width-bottom:1px;border-bottom: solid 1px;background-color:#c6c2c2;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" align="center" colspan="4">
                              Descuentos por línea
                            </td>
                          </tr>
                          <tr class="tituloTabla">
                            <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="center">
                              Nº
                            </td>
                            <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="left">
                              Descripción
                            </td>
                            <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                              %
                            </td>
                            <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                              Descuento
                            </td>
                          </tr>
                          <xsl:for-each select="Items/InvoiceLine">
                            <xsl:choose>
                              <xsl:when test="string(normalize-space(DiscountsAndRebates/Discount/DiscountReason))">
                                <xsl:variable name="posicion" select="position()"/>
                                <xsl:for-each select="DiscountsAndRebates/Discount">
                                  <tr>
                                    <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="center" valign="top">
                                      <xsl:value-of select = "$posicion" />
                                    </td>
                                    <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="left" valign="top">
                                      <xsl:value-of select="DiscountReason"/>
                                    </td>
                                    <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                                      <xsl:choose>
                                        <xsl:when test="string(normalize-space(DiscountRate))">
                                          <xsl:value-of select="format-number(DiscountRate, '#.##0,00', 'euro')"/>
                                        </xsl:when>
                                        <xsl:otherwise>
                                          -
                                        </xsl:otherwise>
                                      </xsl:choose>
                                    </td>
                                    <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                                      <xsl:value-of select="format-number(DiscountAmount, '#.##0,00', 'euro')"/>
                                    </td>
                                  </tr>
                                </xsl:for-each>
                              </xsl:when>
                            </xsl:choose>
                          </xsl:for-each>
                        </table>
                      </xsl:when>
                    </xsl:choose>
                  </td>
                  <td align="center" valign="top" style="width:2%;">
                  </td>
                  <td align="center" valign="top" style="width:49%;">
                    <xsl:choose>
                      <xsl:when test="string(normalize-space(InvoiceTotals/GeneralDiscounts))">
                        <table title="Descuentos globales" style="border-style:solid;border-color:black;border-width:1px;width:100%;" cellpadding="3" cellspacing="0">
                          <tr class="cabecera">
                            <td style="border-style-bottom:solid;border-color-bottom:black;border-width-bottom:1px;background-color:#c6c2c2;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" align="center" colspan="3">
                              Descuentos globales
                            </td>
                          </tr>
                          <tr class="tituloTabla">
                            <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="left">
                              Descripción
                            </td>
                            <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                              %
                            </td>
                            <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                              Descuento
                            </td>
                          </tr>
                          <xsl:for-each select="InvoiceTotals/GeneralDiscounts/Discount">
                            <tr>
                              <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="left" valign="top">
                                <xsl:value-of select="DiscountReason"/>
                              </td>
                              <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                                <xsl:choose>
                                  <xsl:when test="string(normalize-space(DiscountRate))">
                                    <xsl:value-of select="format-number(DiscountRate, '#.##0,00', 'euro')"/>
                                  </xsl:when>
                                  <xsl:otherwise>
                                    -
                                  </xsl:otherwise>
                                </xsl:choose>
                              </td>
                              <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                                <xsl:value-of select="format-number(DiscountAmount, '#.##0,00', 'euro')"/>
                              </td>
                            </tr>
                          </xsl:for-each>
                        </table>
                      </xsl:when>
                    </xsl:choose>
                  </td>
                </tr>
              </table>
              
            </xsl:when>
            <xsl:otherwise> <!--SI NO HAY DESCUENTOS POR LINEA MOSTRAMOS SOLO LA TABLA CON DESCUENTOS GLOBALES, SI LOS HAY-->
              
              <xsl:choose>
                <xsl:when test="string(normalize-space(InvoiceTotals/GeneralDiscounts))">
                  <table title="Descuentos globales" style="border-style:solid;border-color:black;border-width:1px;width:49%;" cellpadding="3" cellspacing="0">
                    <tr class="cabecera">
                      <td style="border-style-bottom:solid;border-color-bottom:black;border-width-bottom:1px;background-color:#c6c2c2;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" align="center" colspan="3">
                        Descuentos globales
                      </td>
                    </tr>
                    <tr class="tituloTabla">
                      <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="left">
                        Descripción
                      </td>
                      <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                        %
                      </td>
                      <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                        Descuento
                      </td>
                    </tr>
                    <xsl:for-each select="InvoiceTotals/GeneralDiscounts/Discount">
                      <tr>
                        <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="left" valign="top">
                          <xsl:value-of select="DiscountReason"/>
                        </td>
                        <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                          <xsl:choose>
                            <xsl:when test="string(normalize-space(DiscountRate))">
                              <xsl:value-of select="format-number(DiscountRate, '#.##0,00', 'euro')"/>
                            </xsl:when>
                            <xsl:otherwise>
                              -
                            </xsl:otherwise>
                          </xsl:choose>
                        </td>
                        <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                          <xsl:value-of select="format-number(DiscountAmount, '#.##0,00', 'euro')"/>
                        </td>
                      </tr>
                    </xsl:for-each>
                  </table>
                </xsl:when>
              </xsl:choose>
              
            </xsl:otherwise>
          </xsl:choose>


          <xsl:choose>
            <xsl:when test="string(normalize-space(InvoiceTotals/AmountsWithheld))"> <!--SI HAY RETENCION GLOBAL DEJAMOS ESPACION CON LA TABLA ANTERIOR-->
              <table width="100%">
                <tr>
                  <td height="10px">

                  </td>
                </tr>
              </table>
            </xsl:when>
          </xsl:choose>

          <xsl:choose> <!--SI HAY RETENCION GLOBAL MOSTRAMOS LA TABLA-->
            <xsl:when test="string(normalize-space(InvoiceTotals/AmountsWithheld))">
              <table title="Descuentos globales" style="border-style:solid;border-color:black;border-width:1px;width:47%;" cellpadding="3" cellspacing="0">
                <tr class="cabecera">
                  <td style="border-style-bottom:solid;border-color-bottom:black;border-width-bottom:1px;background-color:#c6c2c2;font-family: Arial, Helvetica, sans-serif;font-size: 12px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" align="center" colspan="2">
                    Retención global
                  </td>
                </tr>
                <tr class="tituloTabla">
                  <td style="border-style-right:solid;border-color-right:black;border-width-right:1px;background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="left">
                    Descripción
                  </td>
                  <td style="background-color:#DDDDDD;font-family: Arial, Helvetica, sans-serif;font-size: 9px;font-weight: bold;background-image: url('fg.png');-webkit-print-color-adjust: exact;white-space: nowrap;" class="tituloTabla_Dch" align="right">
                    Retención
                  </td>
                </tr>
                <xsl:for-each select="InvoiceTotals/AmountsWithheld">
                  <tr>
                    <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;border-style-right:solid;border-color-right:black;border-width-right:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="left" valign="top">
                      <xsl:value-of select="WithholdingReason"/>
                    </td>
                    <td style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 9px;border-top: solid 1px #000000;border-right: solid 1px #000000;white-space: nowrap;" align="right" valign="top">
                      <xsl:value-of select="format-number(WithholdingAmount, '#.##0,00', 'euro')"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </table>
            </xsl:when>
          </xsl:choose>          
          
          <table width="100%">
            <tr>
              <td height="30px">

              </td>
            </tr>
          </table>

          <table style="width:96%;page-break-after: always;" cellpadding="0" cellspacing="0">
            <tr>
              <td valign="top" width="70%">
                <xsl:choose>
                  <xsl:when test="string(normalize-space($ROOT/*/FileHeader/FactoringAssignmentData/Assignee/TaxIdentification/TaxIdentificationNumber))">
                    <table cellpadding="2" cellspacing="0">
                      <tr>
                        <td colspan="2" style="border-style-left:solid;border-color-left:black;border-width-left:1px;font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;padding-left: 5px;">
                          Datos de Pago
                        </td>
                      </tr>
                      <tr>
                        <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:8px;">

                        </td>
                        <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                          Cesión de pago
                        </td>
                      </tr>
                      <tr>
                        <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                        </td>
                        <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                          <xsl:choose>
                            <xsl:when test="$ROOT/*/FileHeader/FactoringAssignmentData/Assignee/TaxIdentification/PersonTypeCode = 'F'">
                              <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/Assignee/Individual/Name"/>
                              <xsl:text> </xsl:text>
                              <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/Assignee/Individual/FirstSurname"/>
                              <xsl:text> </xsl:text>
                              <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/Assignee/Individual/SecondSurname"/>
                            </xsl:when>
                            <xsl:otherwise>
                              <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/Assignee/LegalEntity/CorporateName"/>
                            </xsl:otherwise>
                          </xsl:choose>
                          <xsl:text> (</xsl:text>
                          <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/Assignee/TaxIdentification/TaxIdentificationNumber"/>
                          <xsl:text>)</xsl:text>
                        </td>
                      </tr>
                      <tr>
                        <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                        </td>
                        <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                          Modo - Transferencia bancaria
                        </td>
                      </tr>
                      <tr>
                        <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                        </td>
                        <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                          IBAN -
                          <xsl:choose>
                            <xsl:when test="string(normalize-space($ROOT/*/FileHeader/FactoringAssignmentData/PaymentDetails/Installment/AccountToBeCredited/IBAN))">
                              <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/PaymentDetails/Installment/AccountToBeCredited/IBAN"/>
                            </xsl:when>
                            <xsl:otherwise>
                              <xsl:value-of select="$ROOT/*/FileHeader/FactoringAssignmentData/PaymentDetails/Installment/AccountToBeDebited/IBAN"/>
                            </xsl:otherwise>
                          </xsl:choose>
                        </td>
                      </tr>
                    </table>
                  </xsl:when>
                  <xsl:otherwise>
                    <table cellpadding="2" cellspacing="0">
                      <tr>
                        <td colspan="2" style="border-style-left:solid;border-color-left:black;border-width-left:1px;font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;padding-left: 5px;">
                          Datos de Pago
                        </td>
                      </tr>
                      <tr>
                        <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:10px;">

                        </td>
                        <td width="100%" style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                          Modo - Transferencia bancaria
                        </td>
                      </tr>
                      <tr>
                        <td style="border-style-left:solid;border-color-left:black;border-width-left:1px;width:1;">

                        </td>
                        <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;padding-left: 10px;">
                          IBAN -
                          <xsl:choose>
                            <xsl:when test="string(normalize-space(PaymentDetails/Installment/AccountToBeCredited/IBAN))">
                              <xsl:value-of select="PaymentDetails/Installment/AccountToBeCredited/IBAN"/>
                            </xsl:when>
                            <xsl:otherwise>
                              <xsl:value-of select="PaymentDetails/Installment/AccountToBeDebited/IBAN"/>
                            </xsl:otherwise>
                          </xsl:choose>
                        </td>
                      </tr>
                    </table>
                  </xsl:otherwise>
                </xsl:choose>
              </td>
              <td valign="top" width="30%">
                <table style="width:100%;" cellpadding="3" cellspacing="0">
                  <tr>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;">
                      Base imponible
                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;" align="right">
                      <xsl:value-of select="format-number(InvoiceTotals/TotalGrossAmountBeforeTaxes, '#.##0,00', 'euro')"/>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;">
                      Suplidos
                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;" align="right">
                      <xsl:choose>
                        <xsl:when test="number(InvoiceTotals/TotalReimbursableExpenses) != number(0) and string(normalize-space(InvoiceTotals/TotalReimbursableExpenses))">
                          <xsl:value-of select="format-number(InvoiceTotals/TotalReimbursableExpenses, '#.##0,00', 'euro')"/>
                        </xsl:when>
                        <xsl:otherwise>
                          0,00
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;">
                      Impuestos repercutidos
                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;" align="right">
                      <xsl:choose>
                        <xsl:when test="number(InvoiceTotals/TotalTaxOutputs) != number(0)">
                          <xsl:value-of select="format-number(InvoiceTotals/TotalTaxOutputs, '#.##0,00', 'euro')"/>
                        </xsl:when>
                        <xsl:otherwise>
                          0,00
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>                 
                  <tr>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;">
                      Impuestos retenidos
                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;" align="right">
                      <xsl:choose>
                        <xsl:when test="number(InvoiceTotals/TotalTaxesWithheld) != number(0)">
                          <xsl:value-of select="format-number(InvoiceTotals/TotalTaxesWithheld, '#.##0,00', 'euro')"/>
                        </xsl:when>
                        <xsl:otherwise>
                          0,00
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;">
                      Retención global
                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 10px;" align="right">
                      <xsl:choose>
                        <xsl:when test="string(normalize-space(InvoiceTotals/AmountsWithheld/WithholdingAmount))">
                          <xsl:choose>
                            <xsl:when test="number(InvoiceTotals/AmountsWithheld/WithholdingAmount) != number(0)">
                              <xsl:value-of select="format-number(InvoiceTotals/AmountsWithheld/WithholdingAmount, '#.##0,00', 'euro')"/>
                            </xsl:when>
                            <xsl:otherwise>
                              0,00
                            </xsl:otherwise>
                          </xsl:choose>
                        </xsl:when>
                        <xsl:otherwise>
                          0,00
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="2" height="2px" style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;">
                    </td>
                  </tr>
                  <tr>
                    <td colspan="2" height="3px" style="border-style-top:solid;border-color-top:black;border-width-top:1px;font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;">
                    </td>
                  </tr>
                  <tr>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;">
                      Total a pagar
                    </td>
                    <td style="font-family: Arial, Helvetica, sans-serif;font-size: 11px;font-weight: bold;" align="right">
                      <xsl:value-of select="format-number(InvoiceTotals/TotalExecutableAmount, '#.##0,00', 'euro')"/>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </xsl:for-each>
      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
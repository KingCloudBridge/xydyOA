package cassette;


/**
 * 药盒订单明细
 * @author Tab
 *
 */
public class CassetteOrderDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	private Integer req_id;
	private Integer item_id;
	private String req_drug_name;
	private String drug_name;
	private String drug_spec;
	private String manuf_name;
	private Integer case_qty;
	private String fee_type;
	private Integer drug_sample;
	private String drug_code;
	private String cas_result;
	private String ship_status;
	private String vane;
	private String cup;
	private Integer slidingholder;
	private Integer tip;
	private String partition_plate;
	private Double ppheight;
	private String rpm;
	private String cas_code;
	private String cas_id;
	private String req_manuf_name;
	private String req_drug_spec;
	private String drug_goodsname;
	private Double cas_price;
	
	private Integer invoice_id;
	private Integer claim_id;
	public Integer getReq_id()
	{
		return req_id;
	}
	public void setReq_id(Integer reqId)
	{
		req_id = reqId;
	}
	public Integer getItem_id()
	{
		return item_id;
	}
	public void setItem_id(Integer itemId)
	{
		item_id = itemId;
	}
	public String getDrug_name()
	{
		return drug_name;
	}
	public void setDrug_name(String drugName)
	{
		drug_name = drugName;
	}
	public String getDrug_spec()
	{
		return drug_spec;
	}
	public void setDrug_spec(String drugSpec)
	{
		drug_spec = drugSpec;
	}
	public String getManuf_name()
	{
		return manuf_name;
	}
	public void setManuf_name(String manufName)
	{
		manuf_name = manufName;
	}

	public String getFee_type()
	{
		return fee_type;
	}
	public void setFee_type(String feeType)
	{
		fee_type = feeType;
	}
	public Integer getDrug_sample()
	{
		return drug_sample;
	}
	public void setDrug_sample(Integer drugSample)
	{
		drug_sample = drugSample;
	}
	public String getDrug_code()
	{
		return drug_code;
	}
	public void setDrug_code(String drugCode)
	{
		drug_code = drugCode;
	}
	public String getCas_result()
	{
		return cas_result;
	}
	public void setCas_result(String casResult)
	{
		cas_result = casResult;
	}
	public String getShip_status()
	{
		return ship_status;
	}
	public void setShip_status(String shipStatus)
	{
		ship_status = shipStatus;
	}
	public Integer getSlidingholder()
	{
		return slidingholder;
	}
	public void setSlidingholder(Integer slidingholder)
	{
		this.slidingholder = slidingholder;
	}
	public Integer getTip()
	{
		return tip;
	}
	public void setTip(Integer tip)
	{
		this.tip = tip;
	}
	public String getPartition_plate()
	{
		return partition_plate;
	}
	public void setPartition_plate(String partitionPlate)
	{
		partition_plate = partitionPlate;
	}
	
	public String getRpm()
	{
		return rpm;
	}
	public void setRpm(String rpm)
	{
		this.rpm = rpm;
	}
	public Integer getCase_qty()
	{
		return case_qty;
	}
	public void setCase_qty(Integer caseQty)
	{
		case_qty = caseQty;
	}
	public void setVane(String vane)
	{
		this.vane = vane;
	}
	public String getVane()
	{
		return vane;
	}
	public void setCas_code(String cas_code)
	{
		this.cas_code = cas_code;
	}
	public String getCas_code()
	{
		return cas_code;
	}
	public String getReq_drug_name()
	{
		return req_drug_name;
	}
	public void setReq_drug_name(String reqDrugName)
	{
		req_drug_name = reqDrugName;
	}
	public String getCas_id()
	{
		return cas_id;
	}
	public void setCas_id(String casId)
	{
		cas_id = casId;
	}
	public Double getPpheight()
	{
		return ppheight;
	}
	public void setPpheight(Double ppheight)
	{
		this.ppheight = ppheight;
	}
	public String getCup()
	{
		return cup;
	}
	public void setCup(String cup)
	{
		this.cup = cup;
	}
	public void setReq_manuf_name(String req_manuf_name)
	{
		this.req_manuf_name = req_manuf_name;
	}
	public String getReq_manuf_name()
	{
		return req_manuf_name;
	}
	public String getReq_drug_spec()
	{
		return req_drug_spec;
	}
	public void setReq_drug_spec(String reqDrugSpec)
	{
		req_drug_spec = reqDrugSpec;
	}
	public String getDrug_goodsname()
	{
		return drug_goodsname;
	}
	public void setDrug_goodsname(String drugGoodsname)
	{
		drug_goodsname = drugGoodsname;
	}
	public Double getCas_price() {
		return cas_price;
	}
	public void setCas_price(Double casPrice) {
		cas_price = casPrice;
	}
	public Integer getInvoice_id()
	{
		return invoice_id;
	}
	public void setInvoice_id(Integer invoiceId)
	{
		invoice_id = invoiceId;
	}
	public Integer getClaim_id()
	{
		return claim_id;
	}
	public void setClaim_id(Integer claimId)
	{
		claim_id = claimId;
	}


}

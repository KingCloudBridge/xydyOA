package material;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class InStockDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer in_id;
	private Integer s_id;
	private String kind;
	private String name;
	private String spec;
	private Integer order_amount;
	private Integer in_amount;
	private Integer remain_amount;
	private String unit;
	private String lot_no;
	private String exp_date;
	private String invoice_no;
	private String stock;
	private String memo;
	public Integer getIn_id()
	{
		return in_id;
	}
	public void setIn_id(Integer inId)
	{
		in_id = inId;
	}
	public Integer getS_id()
	{
		return s_id;
	}
	public void setS_id(Integer sId)
	{
		s_id = sId;
	}
	
	public String getKind()
	{
		return kind;
	}
	public void setKind(String kind)
	{
		this.kind = kind;
	}
	public String getName()
	{
		return name;
	}
	public void setName(String name)
	{
		this.name = name;
	}
	public String getSpec()
	{
		return spec;
	}
	public void setSpec(String spec)
	{
		this.spec = spec;
	}
	public Integer getOrder_amount()
	{
		return order_amount;
	}
	public void setOrder_amount(Integer orderAmount)
	{
		order_amount = orderAmount;
	}
	public Integer getIn_amount()
	{
		return in_amount;
	}
	public void setIn_amount(Integer inAmount)
	{
		in_amount = inAmount;
	}
	
	public Integer getRemain_amount()
	{
		return remain_amount;
	}
	public void setRemain_amount(Integer remainAmount)
	{
		remain_amount = remainAmount;
	}
	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}
	
	public String getLot_no()
	{
		return lot_no;
	}
	public void setLot_no(String lotNo)
	{
		lot_no = lotNo;
	}
	public String getExp_date()
	{
		return exp_date;
	}
	public void setExp_date(String expDate)
	{
		exp_date = expDate;
	}
	public String getInvoice_no()
	{
		return invoice_no;
	}
	public void setInvoice_no(String invoiceNo)
	{
		invoice_no = invoiceNo;
	}
	public String getStock()
	{
		return stock;
	}
	public void setStock(String stock)
	{
		this.stock = stock;
	}
	public String getMemo()
	{
		return memo;
	}
	public void setMemo(String memo)
	{
		this.memo = memo;
	}
	
	
}

package material;

import java.math.BigDecimal;
import java.util.Date;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class ShipReqDetail implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer ship_id;
	private Integer s_id;
	private String kind;
	private String name;
	private String alias;
	private String spec;
	private String lot_no;
	private Integer order_amount;
	private Integer amount;
	private String unit;
	private BigDecimal price;
	private BigDecimal money;
	private Date   ship_time;//真正发货时间
	private String memo;
	public Integer getShip_id()
	{
		return ship_id;
	}
	public void setShip_id(Integer shipId)
	{
		ship_id = shipId;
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
	
	public String getAlias()
	{
		return alias;
	}
	public void setAlias(String alias)
	{
		this.alias = alias;
	}
	public String getSpec()
	{
		return spec;
	}
	public void setSpec(String spec)
	{
		this.spec = spec;
	}
	
	public String getLot_no()
	{
		return lot_no;
	}
	public void setLot_no(String lotNo)
	{
		lot_no = lotNo;
	}
	
	public Integer getOrder_amount()
	{
		return order_amount;
	}
	public void setOrder_amount(Integer orderAmount)
	{
		order_amount = orderAmount;
	}
	public Integer getAmount()
	{
		return amount;
	}
	public void setAmount(Integer amount)
	{
		this.amount = amount;
	}
	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}
	
	public BigDecimal getPrice()
	{
		return price;
	}
	public void setPrice(BigDecimal price)
	{
		this.price = price;
	}
	public BigDecimal getMoney()
	{
		return money;
	}
	public void setMoney(BigDecimal money)
	{
		this.money = money;
	}
	
	public Date getShip_time()
	{
		return ship_time;
	}
	public void setShip_time(Date shipTime)
	{
		ship_time = shipTime;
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

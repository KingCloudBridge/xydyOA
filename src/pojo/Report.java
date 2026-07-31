package pojo;

import java.math.BigDecimal;

/**
 * Created by Administrator on 2017/8/24.
 */
public class Report {

    private String productName;
    private Integer sNo;
	private String pSpec;
	private Integer pAmount;
	private String pUnit;
	private BigDecimal pPrice;
	private BigDecimal pMoney;

	public Report(String productName, Integer sNo, String pSpec,String pUnit,Integer pAmount)
	{
		this.productName = productName;
		this.sNo = sNo;
		this.pSpec = pSpec;
		this.pUnit = pUnit;
		this.pAmount = pAmount;
	}

	public Report(String productName,Integer sNo, String pSpec, String pUnit,  Integer pAmount,BigDecimal pPrice, BigDecimal pMoney)
	{

		this.productName = productName;
		this.sNo = sNo;
		this.pSpec = pSpec;
		this.pUnit = pUnit;
		this.pAmount = pAmount;
		this.pPrice = pPrice;
		this.pMoney = pMoney;
	}

	public String getProductName()
	{
		return productName;
	}

	public void setProductName(String productName)
	{
		this.productName = productName;
	}


	public Integer getsNo()
	{
		return sNo;
	}

	public void setsNo(Integer sNo)
	{
		this.sNo = sNo;
	}

	public String getpSpec()
	{
		return pSpec;
	}

	public void setpSpec(String pSpec)
	{
		this.pSpec = pSpec;
	}

	public Integer getpAmount()
	{
		return pAmount;
	}

	public void setpAmount(Integer pAmount)
	{
		this.pAmount = pAmount;
	}

	public String getpUnit()
	{
		return pUnit;
	}

	public void setpUnit(String pUnit)
	{
		this.pUnit = pUnit;
	}

	public BigDecimal getpPrice()
	{
		return pPrice;
	}

	public void setpPrice(BigDecimal pPrice)
	{
		this.pPrice = pPrice;
	}

	public BigDecimal getpMoney()
	{
		return pMoney;
	}

	public void setpMoney(BigDecimal pMoney)
	{
		this.pMoney = pMoney;
	}



	
}

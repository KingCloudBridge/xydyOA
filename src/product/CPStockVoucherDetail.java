package product;

import java.math.BigDecimal;
import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class CPStockVoucherDetail implements java.io.Serializable
{
	private static final long serialVersionUID = 1L;

	private Integer item_id;
	private Integer voucher_id;
	private Integer part_id;
	private String part_code;
	private String part_name;
	private String part_spec;
	private Integer stock_type;
	private String product_sn;
	private String sn_code;
	private BigDecimal unit_price;
	private String unit;
	private Integer need_qty;  
	private BigDecimal acct_qty;
	private BigDecimal total_price;
	private String batch_no;
	private String warehouse;
	private Integer supplier_id;
	private String supplier_name;
	private String remark;

	public CPStockVoucherDetail()
	{

	}

	public Integer getItem_id()
	{
		return item_id;
	}
	public void setItem_id(Integer item_id)
	{
		this.item_id = item_id;
	}

	public Integer getVoucher_id()
	{
		return voucher_id;
	}
	public void setVoucher_id(Integer voucher_id)
	{
		this.voucher_id = voucher_id;
	}

	public Integer getPart_id()
	{
		return part_id;
	}
	public void setPart_id(Integer part_id)
	{
		this.part_id = part_id;
	}

	public String getPart_code()
	{
		return part_code;
	}
	public void setPart_code(String part_code)
	{
		this.part_code = part_code;
	}

	public String getPart_name()
	{
		return part_name;
	}
	public void setPart_name(String part_name)
	{
		this.part_name = part_name;
	}

	public String getPart_spec()
	{
		return part_spec;
	}
	public void setPart_spec(String part_spec)
	{
		this.part_spec = part_spec;
	}

	public Integer getStock_type()
	{
		return stock_type;
	}
	public void setStock_type(Integer stock_type)
	{
		this.stock_type = stock_type;
	}

	public String getProduct_sn()
	{
		return product_sn;
	}
	public void setProduct_sn(String product_sn)
	{
		this.product_sn = product_sn;
	}

	public String getSn_code()
	{
		return sn_code;
	}
	public void setSn_code(String sn_code)
	{
		this.sn_code = sn_code;
	}

	public BigDecimal getUnit_price()
	{
		return unit_price;
	}
	public void setUnit_price(BigDecimal unit_price)
	{
		this.unit_price = unit_price;
	}

	public String getUnit()
	{
		return unit;
	}
	public void setUnit(String unit)
	{
		this.unit = unit;
	}

	public BigDecimal getAcct_qty()
	{
		return acct_qty;
	}
	public void setAcct_qty(BigDecimal acct_qty)
	{
		this.acct_qty = acct_qty;
	}

	public BigDecimal getTotal_price()
	{
		return total_price;
	}
	public void setTotal_price(BigDecimal total_price)
	{
		this.total_price = total_price;
	}

	public String getBatch_no()
	{
		return batch_no;
	}
	public void setBatch_no(String batch_no)
	{
		this.batch_no = batch_no;
	}

	public String getWarehouse()
	{
		return warehouse;
	}
	public void setWarehouse(String warehouse)
	{
		this.warehouse = warehouse;
	}

	public Integer getSupplier_id()
	{
		return supplier_id;
	}
	public void setSupplier_id(Integer supplier_id)
	{
		this.supplier_id = supplier_id;
	}

	public String getSupplier_name()
	{
		return supplier_name;
	}
	public void setSupplier_name(String supplier_name)
	{
		this.supplier_name = supplier_name;
	}

	public String getRemark()
	{
		return remark;
	}
	public void setRemark(String remark)
	{
		this.remark = remark;
	}
	public Integer getNeed_qty() {
    return need_qty;
	}
	public void setNeed_qty(Integer need_qty) {
	    this.need_qty = need_qty;
	}
}
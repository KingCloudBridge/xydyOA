package product;

import java.util.Date;
import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class CPStockVoucher implements java.io.Serializable
{
	private static final long serialVersionUID = 1L;

	private Integer voucher_id;
	private String voucher_no;
	private Date voucher_date;
	private String acct_type;
	private String order_no;
	private String project_name;
	private String product_model;
	private String warehouse_location;
	private String receiver;
	private Date receive_time;
	private String out_emp;
	private Date out_time;
	private String opt_emp;
	private String confirm_emp;
	private Date confirm_date;
	private String confirm_flag;
	private String remark;

	public CPStockVoucher()
	{

	}

	public Integer getVoucher_id()
	{
		return voucher_id;
	}
	public void setVoucher_id(Integer voucher_id)
	{
		this.voucher_id = voucher_id;
	}

	public String getVoucher_no()
	{
		return voucher_no;
	}
	public void setVoucher_no(String voucher_no)
	{
		this.voucher_no = voucher_no;
	}

	public Date getVoucher_date()
	{
		return voucher_date;
	}
	public void setVoucher_date(Date voucher_date)
	{
		this.voucher_date = voucher_date;
	}

	public String getAcct_type()
	{
		return acct_type;
	}
	public void setAcct_type(String acct_type)
	{
		this.acct_type = acct_type;
	}

	public String getOrder_no()
	{
		return order_no;
	}
	public void setOrder_no(String order_no)
	{
		this.order_no = order_no;
	}

	public String getProject_name()
	{
		return project_name;
	}
	public void setProject_name(String project_name)
	{
		this.project_name = project_name;
	}

	public String getProduct_model()
	{
		return product_model;
	}
	public void setProduct_model(String product_model)
	{
		this.product_model = product_model;
	}

	public String getWarehouse_location()
	{
		return warehouse_location;
	}
	public void setWarehouse_location(String warehouse_location)
	{
		this.warehouse_location = warehouse_location;
	}

	public String getReceiver()
	{
		return receiver;
	}
	public void setReceiver(String receiver)
	{
		this.receiver = receiver;
	}

	public Date getReceive_time()
	{
		return receive_time;
	}
	public void setReceive_time(Date receive_time)
	{
		this.receive_time = receive_time;
	}

	public String getOut_emp()
	{
		return out_emp;
	}
	public void setOut_emp(String out_emp)
	{
		this.out_emp = out_emp;
	}

	public Date getOut_time()
	{
		return out_time;
	}
	public void setOut_time(Date out_time)
	{
		this.out_time = out_time;
	}

	public String getOpt_emp()
	{
		return opt_emp;
	}
	public void setOpt_emp(String opt_emp)
	{
		this.opt_emp = opt_emp;
	}

	public String getConfirm_emp()
	{
		return confirm_emp;
	}
	public void setConfirm_emp(String confirm_emp)
	{
		this.confirm_emp = confirm_emp;
	}

	public Date getConfirm_date()
	{
		return confirm_date;
	}
	public void setConfirm_date(Date confirm_date)
	{
		this.confirm_date = confirm_date;
	}

	public String getConfirm_flag()
	{
		return confirm_flag;
	}
	public void setConfirm_flag(String confirm_flag)
	{
		this.confirm_flag = confirm_flag;
	}

	public String getRemark()
	{
		return remark;
	}
	public void setRemark(String remark)
	{
		this.remark = remark;
	}
}
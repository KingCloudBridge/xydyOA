package cassette;

import java.util.Date;

public class YhPartVoucherInfo implements java.io.Serializable
{

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	private	Integer 	part_voucher_id;
	private	String		part_voucher_no;
	private	Date		part_voucher_date;
	private	String		opt_emp;
	private String		acct_type;
	private Integer		link_id;
	private	String		confirm_emp;
	private	Date		confirm_date;
	private	String		confirm_flag;
	private	String		remark;
	
	public String getPart_voucher_no() {
		return part_voucher_no;
	}
	public void setPart_voucher_no(String partVoucherNo) {
		part_voucher_no = partVoucherNo;
	}
	public Date getPart_voucher_date() {
		return part_voucher_date;
	}
	public void setPart_voucher_date(Date partVoucherDate) {
		part_voucher_date = partVoucherDate;
	}
	public String getOpt_emp() {
		return opt_emp;
	}
	public void setOpt_emp(String optEmp) {
		opt_emp = optEmp;
	}
	public String getAcct_type() {
		return acct_type;
	}
	public void setAcct_type(String acctType) {
		acct_type = acctType;
	}
	public String getConfirm_emp() {
		return confirm_emp;
	}
	public void setConfirm_emp(String confirmEmp) {
		confirm_emp = confirmEmp;
	}
	public Date getConfirm_date() {
		return confirm_date;
	}
	public void setConfirm_date(Date confirmDate) {
		confirm_date = confirmDate;
	}
	public String getConfirm_flag() {
		return confirm_flag;
	}
	public void setConfirm_flag(String confirmFlag) {
		confirm_flag = confirmFlag;
	}
	public String getRemark() {
		return remark;
	}
	public void setRemark(String remark) {
		this.remark = remark;
	}
	public Integer getPart_voucher_id() {
		return part_voucher_id;
	}
	public void setPart_voucher_id(Integer partVoucherId) {
		part_voucher_id = partVoucherId;
	}
	public Integer getLink_id() {
		return link_id;
	}
	public void setLink_id(Integer linkId) {
		link_id = linkId;
	}
	
	
	
}
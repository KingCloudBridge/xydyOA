package cassette;

import java.util.Date;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class YhCassetteVoucherInfo implements java.io.Serializable
{

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	private	Integer 	voucher_id;
	private	String		voucher_no;
	private	String		cas_code;
	private	Date		voucher_date;
	private 	String		voucher_desc;
	private	Integer		asm_id;
	private	String		opt_emp;
	private	String		acct_type;
	private    String      store_type;
	private	String		confirm_emp;
	private	Date		confirm_date;
	private	String		confirm_flag;
	private    String      order_no;
	private 	String		hosp_code; 
	public YhCassetteVoucherInfo(){
		
	}
	public Integer getVoucher_id() {
		return voucher_id;
	}
	public void setVoucher_id(Integer voucherId) {
		voucher_id = voucherId;
	}
	public String getVoucher_no() {
		return voucher_no;
	}
	public void setVoucher_no(String voucherNo) {
		voucher_no = voucherNo;
	}
	public String getCas_code() {
		return cas_code;
	}
	public void setCas_code(String casCode) {
		cas_code = casCode;
	}
	public Date getVoucher_date() {
		return voucher_date;
	}
	public void setVoucher_date(Date voucherDate) {
		voucher_date = voucherDate;
	}
	public String getVoucher_desc() {
		return voucher_desc;
	}
	public void setVoucher_desc(String voucherDesc) {
		voucher_desc = voucherDesc;
	}
	public Integer getAsm_id() {
		return asm_id;
	}
	public void setAsm_id(Integer asmId) {
		asm_id = asmId;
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
	public String getOrder_no() {
		return order_no;
	}
	public void setOrder_no(String orderNo) {
		order_no = orderNo;
	}
	public String getStore_type() {
		return store_type;
	}
	public void setStore_type(String storeType) {
		store_type = storeType;
	}
	public String getHosp_code() {
		return hosp_code;
	}
	public void setHosp_code(String hospCode) {
		hosp_code = hospCode;
	}
	
	
	
}
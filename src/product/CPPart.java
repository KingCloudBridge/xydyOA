package product;

import java.util.Date;

/**
 * 零件信息
 * @author Tab
 *
 */
public class CPPart implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer	part_id;
	private String	part_code;
	private String	part_name;
	private String	part_type;
	private String	part_spec;
	private String	unit;
	private String	source_type;
	private Integer	stock_type;
	private Integer	status;
	private Date	create_time;
	private Date	update_time;
	private String	remark;
	
	public Integer getPart_id() {
		return part_id;
	}
	public void setPart_id(Integer part_id) {
		this.part_id = part_id;
	}
	public String getPart_code() {
		return part_code;
	}
	public void setPart_code(String part_code) {
		this.part_code = part_code;
	}
	public String getPart_name() {
		return part_name;
	}
	public void setPart_name(String part_name) {
		this.part_name = part_name;
	}
	public String getPart_type() {
		return part_type;
	}
	public void setPart_type(String part_type) {
		this.part_type = part_type;
	}
	public String getPart_spec() {
		return part_spec;
	}
	public void setPart_spec(String part_spec) {
		this.part_spec = part_spec;
	}
	public String getUnit() {
		return unit;
	}
	public void setUnit(String unit) {
		this.unit = unit;
	}
	public String getSource_type() {
		return source_type;
	}
	public void setSource_type(String source_type) {
		this.source_type = source_type;
	}
	public Integer getStock_type() {
		return stock_type;
	}
	public void setStock_type(Integer stock_type) {
		this.stock_type = stock_type;
	}
	public Integer getStatus() {
		return status;
	}
	public void setStatus(Integer status) {
		this.status = status;
	}
	public Date getCreate_time() {
		return create_time;
	}
	public void setCreate_time(Date create_time) {
		this.create_time = create_time;
	}
	public Date getUpdate_time() {
		return update_time;
	}
	public void setUpdate_time(Date update_time) {
		this.update_time = update_time;
	}
	public String getRemark() {
		return remark;
	}
	public void setRemark(String remark) {
		this.remark = remark;
	}
}
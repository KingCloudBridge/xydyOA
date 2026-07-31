package dictinfo;

public class CEventType implements java.io.Serializable
{
	/**
	 * 表c_event_type实体类
	 * @author aaron
	 * @date : 2015-5-18 下午03:16:42
	 */
	
	
	private static final long	serialVersionUID	= 1L;
	
	private String code;
	private String name;
	private String prj_desc;
	private String event_schema;
	
	public CEventType()
	{
	}

	public String getCode() {
		return code;
	}

	public void setCode(String code) {
		this.code = code;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getPrj_desc() {
		return prj_desc;
	}

	public void setPrj_desc(String prjDesc) {
		prj_desc = prjDesc;
	}

	public String getEvent_schema() {
		return event_schema;
	}

	public void setEvent_schema(String eventSchema) {
		event_schema = eventSchema;
	}

	
}
package dictinfo;

public class YhDictCode implements java.io.Serializable{
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	private String catalog;
	private String code;
	private String name;
	private String py_code;
	private String dict_desc;
	private String deleted_flag;
	
	public String getCatalog() {
		return catalog;
	}
	
	public void setCatalog(String catalog) {
		this.catalog = catalog;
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
	public String getPy_code() {
		return py_code;
	}
	public void setPy_code(String pyCode) {
		py_code = pyCode;
	}
	public String getDict_desc() {
		return dict_desc;
	}
	public void setDict_desc(String dictDesc) {
		dict_desc = dictDesc;
	}

	public String getDeleted_flag() {
		return deleted_flag;
	}

	public void setDeleted_flag(String deletedFlag) {
		deleted_flag = deletedFlag;
	}
	
}

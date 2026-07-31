package task;

/**
 * 缓存字典Bean
 * @author fangshaolei 2012,08,23
 *
 */
public class DictBean {
	
	private String id;			// 唯一标识
	private String desc;		// 说明
	private String ref;			// 引用的实体Bean或SQL语句
	private String fileName;	// 保存的文件名
	
	public String getId() {
		return id;
	}
	public void setId(String id) {
		this.id = id;
	}
	public String getDesc() {
		return desc;
	}
	public void setDesc(String desc) {
		this.desc = desc;
	}
	public String getRef() {
		return ref;
	}
	public void setRef(String ref) {
		this.ref = ref;
	}
	public String getFileName() {
		return fileName;
	}
	public void setFileName(String fileName) {
		this.fileName = fileName;
	}
	
}

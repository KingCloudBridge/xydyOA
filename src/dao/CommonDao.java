package dao;

public interface CommonDao
{
	/**
	 * 获取最大ID
	 * @param configName 数据库中配置表里的项目
	 * @return 返回对应表的最大ID
	 */
	public int getNewId(final String configName);
	
	/**
	 * 获取日期类型最大ID
	 * @configName 数据库中配置表里的项目
	 * @datePartten 日期格式化字符串
	 * @indexLength 索引部分长度
	 * @return 返回对应表当天的最大ID (201501010001)
	 */
	public String getNewDateId(final String configName, final String datePartten, final int indexLength);
	
	/**
	 * 获取子表对应主表的最大ID
	 * @param pkname 主键名称
	 * @param tablename 子表名称
	 * @param fkname 外键名称
	 * @param fkvalue 外键值
	 * @return 在对应主表主键的子表自增主键的最大ID
	 */
	public int getMaxSubId(final String pkname, final String tablename, final String fkname, final String fkvalue);
}

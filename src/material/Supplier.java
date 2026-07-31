package material;


public class Supplier implements java.io.Serializable{
		private static final long serialVersionUID = 1L;
		private Integer id;
		private String kind;
		private String name;
		private String alias;
		private String brand;
		private String spec;
		private String unit;
		private Integer amount;
		private String deleted_flag;
		private String memo;
		public Integer getId()
		{
			return id;
		}
		public void setId(Integer id)
		{
			this.id = id;
		}
		public String getKind()
		{
			return kind;
		}
		public void setKind(String kind)
		{
			this.kind = kind;
		}
		public String getName()
		{
			return name;
		}
		public void setName(String name)
		{
			this.name = name;
		}
		
		public String getAlias()
		{
			return alias;
		}
		public void setAlias(String alias)
		{
			this.alias = alias;
		}
		public String getBrand()
		{
			return brand;
		}
		public void setBrand(String brand)
		{
			this.brand = brand;
		}
		public String getSpec()
		{
			return spec;
		}
		public void setSpec(String spec)
		{
			this.spec = spec;
		}
		public String getUnit()
		{
			return unit;
		}
		public void setUnit(String unit)
		{
			this.unit = unit;
		}
		public Integer getAmount()
		{
			return amount;
		}
		public void setAmount(Integer amount)
		{
			this.amount = amount;
		}
		
		public String getDeleted_flag()
		{
			return deleted_flag;
		}
		public void setDeleted_flag(String deletedFlag)
		{
			deleted_flag = deletedFlag;
		}
		public String getMemo()
		{
			return memo;
		}
		public void setMemo(String memo)
		{
			this.memo = memo;
		}
}

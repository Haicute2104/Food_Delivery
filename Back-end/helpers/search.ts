interface ObjectSearch {
  keyword: string;
  filter: Record<string, any>;
}

const searchHelper = (query: Record<string, any>): ObjectSearch => {
  let keyword = "";
  let filter: Record<string, any> = {};

  if (query.keyword) {
    keyword = query.keyword;
    filter = { title: { $regex: keyword, $options: "i" } };
  }

  return {
    keyword,
    filter
  };
};

export default searchHelper;

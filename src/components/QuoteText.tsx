interface QuoteTextProps {
  quote: string;
  author: string;
}

function QuoteText(props: QuoteTextProps) {
  return (
    <div className="quote-text mb-40">
      <img src="/assets/images/icons/quote-icon.svg" alt="" className="quote-text__icon" />
      <p className="quote-text__desc mb-3 font-20 fw-500 text-heading">“{props.quote}</p>
      <h6 className="quote-text__name">{props.author}</h6>
    </div>
  );
}
export default QuoteText;
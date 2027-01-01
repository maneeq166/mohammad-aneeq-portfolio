// Keep these narratives in the project route chunk, away from the homepage.
import type { symbols } from '../components/Architecture';

type Step = readonly [icon: keyof typeof symbols, title: string, technology: string, description: string];
type Flow = { name: string; steps: [Step, Step, Step, Step, Step, Step] };
export type Architecture = [Flow, Flow, Flow];

export const diagrams: Record<string, Architecture> = {
  'document-summary-chat-assistant': [
    { name: 'Document chat', steps: [
      ['chat', 'Ask a question', 'Streamlit', 'The reader asks a question about the uploaded document. The client sends the question with the document and session IDs.'],
      ['branch', 'Choose context', 'FastAPI', 'A keyword check routes summary requests to the saved summary. Questions about the contents follow the passage search shown here.'],
      ['search', 'Find passages', 'FAISS', 'LangChain opens the index for this document and retrieves up to four chunks closest to the question. It joins their text into one context.'],
      ['database', 'Load history', 'SQLite', 'The chat service fetches messages for this session and document in order. Earlier turns give follow-up questions their context.'],
      ['brain', 'Write an answer', 'Llama 3.1 · 8B', 'The prompt combines the question, conversation history and selected text. The model uses that material to compose a reply.'],
      ['check', 'Save the turn', 'SQLite · Streamlit', 'The service saves the question and reply separately under the same session and document, then returns the answer to the reader.'],
    ] },
    { name: 'Index a file', steps: [
      ['upload', 'Upload a file', 'Streamlit', 'The reader chooses a PDF, Word document or image. The interface sends the file to the upload route.'],
      ['shield', 'Check format', 'FastAPI', 'The upload handler validates the extension and selects a reader for PDF, DOCX, PNG or JPEG. Unsupported types stop here.'],
      ['file', 'Extract text', 'PyMuPDF · OCR', 'PyMuPDF reads PDF pages and python-docx reads Word paragraphs. Images go through OCR.space to turn visible characters into text.'],
      ['layers', 'Split by page', 'LangChain', 'The splitter works within each page and targets 1,000 characters with up to 150 characters of overlap to preserve context at boundaries.'],
      ['network', 'Embed chunks', 'MiniLM-L6-v2', 'A Hugging Face endpoint converts each chunk into a vector. The vector store keeps the corresponding text available for retrieval.'],
      ['database', 'Save the index', 'FAISS', 'A new document ID identifies a local FAISS index. Later questions can open that index without searching other uploads.'],
    ] },
    { name: 'Summarise', steps: [
      ['file', 'Collect text', 'Python', 'After indexing, the summary service joins the extracted chunks in document order so each summary starts from the same text.'],
      ['branch', 'Launch four tasks', 'asyncio.gather', 'Three tasks request short, medium and long summaries. A fourth extracts the key points. They run concurrently.'],
      ['brain', 'Run the prompts', 'LangChain', 'Each summary prompt specifies a length. The key-point prompt asks for a list, and both prompt types include output format instructions.'],
      ['layers', 'Parse results', 'Output parsers', 'The chains extract the summary text or key points from each model response and combine the four outputs into one result.'],
      ['database', 'Store summaries', 'SQLite', 'The document record holds its ID, original filename, three summary lengths and key points. The upload response also reports the chunk count.'],
      ['chat', 'Reuse a summary', 'Chat service', 'When a reader requests a specific length or key points, the service loads that field as context. A general summary request defaults to medium.'],
    ] },
  ],
  'retail-support-agent': [
    { name: 'Order lookup', steps: [
      ['chat', 'Ask about an order', 'Support request', 'A customer asks about a purchase or delivery. The request provides the customer context for the lookup.'],
      ['shield', 'Check the request', 'FastAPI', 'The API validates the question and customer context before the agent can request order information.'],
      ['branch', 'Select a tool', 'Support agent', 'The agent decides whether the question needs order information, shipment details or supporting policy text.'],
      ['server', 'Look up the order', 'MCP', 'An order tool checks the purchase against the customer context. A failed ownership check stops the lookup.'],
      ['box', 'Check delivery', 'Shipment tool', 'For a delivery question the agent uses the shipment lookup to obtain the available tracking status for the order.'],
      ['check', 'Report the result', 'Support reply', 'The response describes what the lookup established. If the information is missing, the agent can ask for clarification or hand off the case.'],
    ] },
    { name: 'Search', steps: [
      ['search', 'Choose a source', 'Product or policy', 'The agent distinguishes a catalogue question from a question about store rules so it can search the relevant collection.'],
      ['file', 'Match keywords', 'BM25', 'Keyword search ranks records containing the terms in the question. This is particularly useful for specific product names.'],
      ['network', 'Match meaning', 'Vector search', 'A separate semantic search looks for related passages even when their wording differs from the query. The keyword and semantic searches run against the same query.'],
      ['branch', 'Merge rankings', 'Hybrid retrieval', 'Reciprocal rank fusion combines the two result lists by position. A passage that ranks highly in both lists gains support from both searches.'],
      ['shield', 'Check evidence', 'Grounding', 'The retrieval layer can withhold weak matches. A similar product or a loosely related policy does not establish a fact about this request.'],
      ['chat', 'Answer with sources', 'RAG', 'The agent uses the retained evidence to answer the question and returns references to the source records behind its answer.'],
    ] },
    { name: 'Policy checks', steps: [
      ['chat', 'Read the question', 'Return enquiry', 'A customer asks whether an item can be returned. The agent needs both purchase facts and the applicable store policy.'],
      ['box', 'Check the purchase', 'Order lookup', 'An authorised lookup supplies the relevant order facts. The agent cannot use another customer’s order to decide eligibility.'],
      ['search', 'Find the policy', 'Retrieval', 'The agent searches the policy documents for the rules that apply to the request, including the return window.'],
      ['layers', 'Compare the facts', 'Agent state', 'The agent keeps results from previous tool calls together and compares the available purchase information with the retrieved rule.'],
      ['shield', 'Check the decision', 'Response checks', 'A conclusion needs supporting evidence. If details are incomplete, the agent can ask a follow-up question or refer the case for review.'],
      ['chart', 'Trace the outcome', 'Execution trace', 'The run records the tool sequence and outcome for evaluation. The customer receives an explanation of the decision and the relevant evidence.'],
    ] },
  ],
  'jamia-connect': [
    { name: 'Messaging', steps: [
      ['chat', 'Open a chat', 'React', 'A student opens a private conversation with a classmate. The client uses the two usernames to identify the participants.'],
      ['network', 'Join a room', 'Socket.io', 'On connection the server joins the student to a room identified by username. This provides a destination for messages addressed to that student.'],
      ['send', 'Send a message', 'Socket.io', 'The client emits a message event. The socket handler looks up sender and recipient records before creating a message.'],
      ['database', 'Save the message', 'MongoDB', 'The server stores the message with references to both users and reads the saved record back for delivery.'],
      ['branch', 'Deliver to both', 'Socket.io', 'The server emits the saved message to the sender’s and recipient’s rooms. It does not broadcast the conversation to the campus.'],
      ['history', 'Reopen the thread', 'Express · MongoDB', 'The history endpoint retrieves messages between the two students in both directions so an earlier conversation can be reopened.'],
    ] },
    { name: 'JMI notices', steps: [
      ['news', 'Open notices', 'React', 'The notice board requests university updates from the backend. The server first checks whether a recent copy is available.'],
      ['clock', 'Check freshness', 'MongoDB', 'If notices were saved within the past 24 hours, the server returns those records immediately. The remaining steps show a refresh.'],
      ['server', 'Fetch the page', 'Axios', 'When a refresh is needed, the backend requests the JMI examination website to collect the latest announcements.'],
      ['file', 'Read notices', 'Cheerio', 'The parser reads the scrolling notices and admission announcements, extracting titles and links from the page.'],
      ['layers', 'Remove duplicates', 'Node.js', 'The controller combines the extracted entries and removes duplicates so repeated announcements appear only once.'],
      ['database', 'Refresh the board', 'MongoDB', 'Old records are removed and fresh notices are saved with a timestamp. The notice board can reuse those results during the next day.'],
    ] },
    { name: 'Student tools', steps: [
      ['users', 'Find students', 'React · Express', 'Students can browse paginated profiles or search by username. Matching ignores letter case. Profiles and shared materials have separate views.'],
      ['upload', 'Share material', 'React', 'A student can publish a blog post with an image or contribute a previous-year exam paper through the paper upload form.'],
      ['file', 'Read the upload', 'Multer', 'Upload middleware handles the file submitted alongside the form fields. The blog and question-paper routes have separate handlers.'],
      ['cloud', 'Store the file', 'Cloudinary', 'The upload helper sends the file to Cloudinary and receives a URL and an asset identifier.'],
      ['database', 'Save the record', 'MongoDB', 'The controller saves the media reference with the post or question-paper metadata so the application can find it later.'],
      ['news', 'Browse resources', 'React', 'The library lists uploaded papers. The blog feed opens individual posts and lets students vote on them.'],
    ] },
  ],
  'handicraft-ecommerce': [
    { name: 'Checkout', steps: [
      ['cart', 'Start checkout', 'Next.js', 'The checkout request carries a list of product IDs and quantities, along with an optional promotional code.'],
      ['database', 'Read prices', 'MongoDB', 'The payment service looks up each product and uses its stored price and weight to calculate the order. Missing products stop checkout.'],
      ['layers', 'Calculate totals', 'Node.js', 'The service adds shipping based on weight and quantity. The supported promotion discounts the product subtotal separately from shipping.'],
      ['coins', 'Convert currency', 'USD to INR', 'The backend converts the total to rupees, checks the amount and sends Razorpay the value in paise.'],
      ['server', 'Create an order', 'Razorpay', 'Razorpay returns an order ID. The backend saves it with the purchase details in a pending order before the payment result arrives.'],
      ['shield', 'Verify payment', 'Express · MongoDB', 'The verification handler checks the payment signature against the order and payment IDs. It records a paid or failed status on the corresponding order.'],
    ] },
    { name: 'Catalogue', steps: [
      ['shield', 'Check admin role', 'JWT · Express', 'Product creation, updates and deletion pass through an administrator check. The catalogue read route is separate.'],
      ['upload', 'Accept images', 'Multer', 'The product route accepts multiple images with the submitted fields. It limits each upload to 15 images.'],
      ['cloud', 'Store images', 'Cloudinary', 'Product images are uploaded to Cloudinary. The application can store their references with the product data.'],
      ['server', 'Check the product', 'Product service', 'The creation service looks up the product name before attempting to insert a new item.'],
      ['database', 'Save the item', 'MongoDB', 'The repository writes the product data, including price, stock, description, images and net weight. Updates and deletes target the product ID.'],
      ['search', 'Browse products', 'Catalogue API', 'A read request can look up a product by name, select a category or return the full set. Swagger documents the available requests.'],
    ] },
    { name: 'Shopping cart', steps: [
      ['users', 'Identify the buyer', 'Account', 'Each cart belongs to a user. The cart service uses the account ID to find the current basket.'],
      ['cart', 'Add products', 'Express', 'Each cart entry identifies a product and a quantity. The service prepares the submitted items for storage.'],
      ['database', 'Create the cart', 'MongoDB', 'The service checks for an existing cart before creating one for the user. A separate read operation loads that cart again.'],
      ['layers', 'Change quantity', 'Cart service', 'The update operation converts the quantity to a number and passes the user ID and product ID to the repository.'],
      ['box', 'Remove an item', 'Cart repository', 'The buyer can remove a selected item. The service also supports deleting the whole basket.'],
      ['coins', 'Price the basket', 'Payment service', 'When the buyer proceeds to checkout, the backend calculates the payable amount from the selected items and current catalogue data.'],
    ] },
  ],
  pathpilot: [
    { name: 'Parse a resume', steps: [
      ['upload', 'Upload a resume', 'React · TypeScript', 'The upload screen sends the resume with the user’s authentication token and their preference for AI-assisted analysis.'],
      ['file', 'Read the file', 'pdf-parse · Mammoth', 'The backend reads text from a PDF with pdf-parse or extracts the raw contents of a DOCX file with Mammoth.'],
      ['layers', 'Separate sections', 'Node.js', 'The parser normalises the text and identifies blocks for education, employment, projects and skills.'],
      ['search', 'Extract fields', 'Rules · NLP', 'Patterns and language processing identify skills, roles, organisations and dates. Each entry becomes a set of fields the dashboard can display.'],
      ['brain', 'Fill gaps if enabled', 'Gemini · optional', 'When AI assistance is enabled, the service can revisit incomplete education or experience entries. It checks the proposed fields before merging them.'],
      ['database', 'Store the profile', 'MongoDB', 'The resume service replaces the previous analysis for that user. The dashboard can retrieve the saved profile without uploading the file again.'],
    ] },
    { name: 'Match jobs', steps: [
      ['users', 'Load the profile', 'Resume API', 'The jobs page reads the saved resume. Skills and experience provide the criteria for evaluating a listing.'],
      ['search', 'Find openings', 'Job service', 'The service searches configured job sources with a query and location. It can use fallback sources when the first search returns too few results.'],
      ['layers', 'Merge listings', 'Node.js', 'The service maps results to one format and removes duplicate listings before comparing jobs with the profile.'],
      ['chart', 'Score each job', '60% skills · 40% level', 'The matcher scores skill overlap and experience level separately. It combines them with a 60 to 40 weighting to produce an overall match score.'],
      ['database', 'Save matches', 'MongoDB', 'The service ranks the matches and stores job records and their user-specific scores separately. This lets different users have different matches for the same job.'],
      ['check', 'Explain the match', 'React', 'Each job card shows the match and lists skills the candidate already has alongside requirements missing from their profile.'],
    ] },
    { name: 'Feedback', steps: [
      ['file', 'Review the resume', 'Rule checks', 'The analysis checks for a summary, enough listed skills and evidence of measurable impact in work descriptions.'],
      ['brain', 'Add suggestions', 'Gemini · optional', 'When enabled and configured, Gemini can suggest strengths, issues and improvements. The rule-based review also works without the model.'],
      ['layers', 'Combine feedback', 'Resume service', 'The service merges the structured suggestions with the rule-based feedback and retains the resulting analysis with the resume.'],
      ['chart', 'Show skill gaps', 'React dashboard', 'The dashboard presents missing skills, role suggestions and short-term actions. The user can also edit the extracted resume fields.'],
      ['send', 'Submit corrections', 'Feedback API', 'A separate skill-feedback endpoint accepts individual corrections or a batch of suggestions for a resume.'],
      ['shield', 'Review changes', 'Admin review', 'Administrators can approve or reject pending feedback. The corrected-skills query reads approved entries for the selected resume.'],
    ] },
  ],
  'url-shortener': [
    { name: 'Create a link', steps: [
      ['link', 'Enter a URL', 'React', 'The form collects a destination URL and lets the owner choose a custom alias or use a generated short link.'],
      ['shield', 'Identify the owner', 'JWT · Express', 'The authenticated request supplies the account ID. The service uses it to associate the link with its owner.'],
      ['search', 'Check the alias', 'MongoDB', 'If the owner chooses a custom alias, the service checks for an existing match. A duplicate alias prevents creation.'],
      ['network', 'Generate a slug', 'Nano ID', 'The service generates a random string of the requested length. It checks that the slug is unused before writing a new link.'],
      ['database', 'Save the link', 'MongoDB', 'The link record connects the destination to its generated slug, optional custom alias and owner. Both short routes can refer to the same record.'],
      ['qr', 'Generate a QR code', 'Node.js · QRCode', 'The service encodes the generated short URL as a QR image. Scanning it goes through the same redirect handler as opening the link.'],
    ] },
    { name: 'Redirect', steps: [
      ['link', 'Open a short link', 'Browser', 'A visitor opens a generated link or a custom alias. Express routes the request to the appropriate lookup handler.'],
      ['search', 'Resolve the slug', 'MongoDB', 'The handler searches the generated slug field or the custom alias field to find the destination record.'],
      ['clock', 'Check expiry', 'Link service', 'The service checks the expiry flag and date. An expired link stops here without redirecting the visitor.'],
      ['network', 'Read visit details', 'UAParser · GeoIP', 'For a valid link the service derives device and browser information, looks up the country when available and reads the referrer.'],
      ['database', 'Check repeat visits', 'MongoDB', 'The service looks for the same link ID and hashed IP before inserting a click record. The stored count is not a count of unique people.'],
      ['send', 'Redirect the visitor', 'Express', 'The controller sends the visitor to the stored destination once the link has passed the checks. A repeat visitor can still follow the link.'],
    ] },
    { name: 'Analytics', steps: [
      ['chart', 'Open link details', 'React', 'The owner selects a short link in the dashboard. A React hook requests the analytics for that link ID.'],
      ['shield', 'Check ownership', 'Express', 'The link query includes the account ID as well as the link ID before returning information for this dashboard view.'],
      ['database', 'Read click records', 'MongoDB', 'The backend loads the saved click records associated with the link and counts them for the response.'],
      ['layers', 'Group the visits', 'React hook', 'The analytics hook groups records by device, country and referrer. Visits without a referrer appear under Direct.'],
      ['chart', 'Render the charts', 'Recharts', 'Charts and breakdown cards turn the grouped records into a view of when visitors arrived and how they reached the destination.'],
      ['link', 'Manage the link', 'Link API', 'The owner can update a link or delete it. Updates to a custom alias include another availability check.'],
    ] },
  ],
};
